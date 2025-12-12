import express from "express";

import { registerUser, getUsers, loginUser, deleteUser, updateUserPassword } from "../controllers/authController.js";

const router = express.Router();

router.post('/register', registerUser);
router.get('/getusers', getUsers);
router.post('/loginuser', loginUser);
router.delete('/delete', deleteUser);
router.put('/updatepassword', updateUserPassword);

export default router;