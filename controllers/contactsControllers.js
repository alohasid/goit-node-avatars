import db from '../models/index.js';
const { Contact } = db;

import HttpError from '../helpers/HttpError.js';

export const getAllContacts = async (req, res, next) => {
    try {
        const contacts = await Contact.findAll({ where: { owner: req.user.id } });
        res.status(200).json(contacts);
    } catch (error) {
        next(error);
    }
};

export const getOneContact = async (req, res, next) => {
    try {
        const { id } = req.params;
        const contact = await Contact.findOne({ where: { id, owner: req.user.id } });
        if (!contact) throw HttpError(404, 'Not found');
        res.status(200).json(contact);
    } catch (error) {
        next(error);
    }
};

export const createContact = async (req, res, next) => {
    try {
        const contact = await Contact.create({ ...req.body, owner: req.user.id });
        res.status(201).json(contact);
    } catch (error) {
        next(error);
    }
};

export const updateContact = async (req, res, next) => {
    try {
        const { id } = req.params;
        const [updated] = await Contact.update(req.body, { where: { id, owner: req.user.id }, returning: true });
        if (!updated) throw HttpError(404, 'Not found');
        const updatedContact = await Contact.findByPk(id);
        res.status(200).json(updatedContact);
    } catch (error) {
        next(error);
    }
};

export const deleteContact = async (req, res, next) => {
    try {
        const { id } = req.params;
        const deleted = await Contact.findOne({ where: { id, owner: req.user.id } });
        if (!deleted) throw HttpError(404, 'Not found');
        await Contact.destroy({ where: { id, owner: req.user.id } });
        res.status(200).json(deleted);
    } catch (error) {
        next(error);
    }
};

export const updateFavorite = async (req, res, next) => {
    try {
        const { contactId } = req.params;
        const { favorite } = req.body;
        const [updated] = await Contact.update({ favorite }, { where: { id: contactId, owner: req.user.id }, returning: true });
        if (!updated) throw HttpError(404, 'Not found');
        const updatedContact = await Contact.findByPk(contactId);
        res.status(200).json(updatedContact);
    } catch (error) {
        next(error);
    }
};