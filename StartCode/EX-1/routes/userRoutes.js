import { Router } from 'express';
import { getUsers, getUser, postUser, putUser, deleteUserById } from '../controllers/userController.js';

const router = Router();

router.get('/', getUsers);
router.get('/:id', getUser);
router.post('/', postUser);
router.put('/:id', putUser);
router.delete('/:id', deleteUserById);

export default router;