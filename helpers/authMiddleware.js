import jwt from 'jsonwebtoken';
import HttpError from './HttpError.js';
import db from '../models/index.js';

const { User } = db;

const authMiddleware = async (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;
        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            throw HttpError(401, 'Not authorized');
        }

        const token = authHeader.split(' ')[1];
        const decoded = jwt.verify(token, process.env.JWT_SECRET || 'secret_key');

        const user = await User.findByPk(decoded.id);
        if (!user || user.token !== token) {
            throw HttpError(401, 'Not authorized');
        }

        req.user = user;
        next();
    } catch (error) {
        next(HttpError(401, 'Not authorized'));
    }
};

export default authMiddleware;