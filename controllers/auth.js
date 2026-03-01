import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import db from '../models/index.js';
import HttpError from '../helpers/HttpError.js';
import Joi from 'joi';
import gravatar from "gravatar";
import fs from "fs/promises";
import path from "path";

const __dirname = path.resolve();

const { User } = db;

const registerSchema = Joi.object({
    email: Joi.string().email().required(),
    password: Joi.string().min(6).required(),
});

const loginSchema = Joi.object({
    email: Joi.string().email().required(),
    password: Joi.string().required(),
});

export const updateAvatar = async (req, res, next) => {
    try {
        if (!req.file) {
            throw HttpError(400, 'Avatar file is required');
        }

        const { id } = req.user;
        const avatarName = req.file.filename;
        const tempPath = req.file.path;
        const newPath = path.join(__dirname, '../public/avatars', avatarName);

        await fs.rename(tempPath, newPath);

        const avatarURL = `/avatars/${avatarName}`;

        const [updated] = await User.update({ avatarURL }, {
            where: { id },
            returning: true
        });

        if (!updated) throw HttpError(404, 'User not found');

        res.status(200).json({ avatarURL });
    } catch (error) {
        next(error);
    }
};

export const register = async (req, res, next) => {
    try {
        const { error } = registerSchema.validate(req.body);
        if (error) throw HttpError(400, error.message);

        const { email, password } = req.body;

        const avatarURL = gravatar.url(email, { s: '250', r: 'pg', d: 'mm' }, true);

        const userExists = await User.findOne({ where: { email } });
        if (userExists) throw HttpError(409, 'Email in use');

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = await User.create({
            email,
            password: hashedPassword,
            subscription: 'starter',
            avatarURL
        });

        res.status(201).json({
            user: {
                email: user.email,
                subscription: user.subscription,
                avatarURL: user.avatarURL
            },
        });
    } catch (error) {
        next(error);
    }
};

export const login = async (req, res, next) => {
    try {
        const { error } = loginSchema.validate(req.body);
        if (error) throw HttpError(400, error.message);

        const { email, password } = req.body;

        const user = await User.findOne({ where: { email } });
        if (!user) throw HttpError(401, 'Email or password is wrong');

        const passwordMatch = await bcrypt.compare(password, user.password);
        if (!passwordMatch) throw HttpError(401, 'Email or password is wrong');

        const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET || 'secret_key', {
            expiresIn: '24h',
        });

        await User.update({ token }, { where: { id: user.id } });

        res.status(200).json({
            token,
            user: {
                email: user.email,
                subscription: user.subscription,
                avatar: user.avatarURL
            },
        });
    } catch (error) {
        next(error);
    }
};

export const logout = async (req, res, next) => {
    try {
        const { id } = req.user;

        const user = await User.findByPk(id);
        if (!user) throw HttpError(401, 'Not authorized');

        await User.update({ token: null }, { where: { id } });

        res.status(204).send();
    } catch (error) {
        next(error);
    }
};

export const current = async (req, res, next) => {
    try {
        const { id } = req.user;
        const user = await User.findByPk(id, {
            attributes: ['email', 'subscription', 'avatarURL'],
        });

        if (!user) throw HttpError(401, 'Not authorized');

        res.status(200).json(user);
    } catch (error) {
        next(error);
    }
};