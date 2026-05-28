import { getAllUsers, getUserById, createUser, updateUser, deleteUser } from '../models/userModel.js';

const getUsers = (req, res) => {
    res.json(getAllUsers());
};

const getUser = (req, res) => {
    const userId = parseInt(req.params.id);
    const user = getUserById(userId);

    if (!user) return res.status(404).json({ error: 'User not found' });
    res.json(user);
};

const postUser = (req, res) => {
    const { name, email } = req.body;

    if (!name || !email) {
        return res.status(400).json({ error: 'Name and email are required' });
    }

    const newUser = createUser({ name, email });
    res.status(201).json(newUser);
};

const putUser = (req, res) => {
    const userId = parseInt(req.params.id);
    const { name, email } = req.body;

    const updated = updateUser(userId, { name, email });
    if (!updated) return res.status(404).json({ error: 'User not found' });

    res.json(updated);
};

const deleteUserById = (req, res) => {
    const userId = parseInt(req.params.id);
    const deleted = deleteUser(userId);

    if (!deleted) return res.status(404).json({ error: 'User not found' });
    res.status(204).send();
};

export { getUsers, getUser, postUser, putUser, deleteUserById };