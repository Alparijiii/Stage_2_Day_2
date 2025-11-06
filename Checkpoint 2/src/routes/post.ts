import express from "express";
import { createPost, getPost, updatePost, deletePost } from "../controllers/post";
import { createUser, getUsers } from "../controllers/user";

export const router = express.Router()

router.post('/users', createUser)
router.get('/users', getUsers)

router.get("/post/:id", getPost);
router.post("/post", createPost);
router.put("/post/:id", updatePost);
router.delete("/post/:id", deletePost);

export default router;