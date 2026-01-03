import express from "express";
import { createUser, updateUser, getUsers } from "../controllers/user.controller.js";

const router = express.Router();

router.post("/", createUser);
router.get("/", getUsers);
// This matches: PUT http://localhost:7000/api/users/:id
router.put('/:id', updateUser);

export default router;