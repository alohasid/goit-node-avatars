import express from 'express';
import {
  getAllContacts,
  getOneContact,
  deleteContact,
  createContact,
  updateContact,
  updateFavorite,
} from '../controllers/contactsControllers.js';
import validateBody from '../helpers/validateBody.js';
import { createContactSchema, updateContactSchema } from '../schemas/contactsSchemas.js';
import authMiddleware from "../helpers/authMiddleware.js";

const router = express.Router();

router.use(authMiddleware);

router.get('/', getAllContacts);

router.get('/:id', getOneContact);

router.post('/', validateBody(createContactSchema), createContact);

router.delete('/:id', deleteContact);

router.put('/:id', validateBody(updateContactSchema), updateContact);

router.patch('/:contactId/favorite', updateFavorite);

export default router;