import { Request, Response } from "express";
import { prisma } from "../connection/client";

export const getPost = async (req: Request, res: Response) => {
  try {
    const id = parseInt(req.params.id);
    if (isNaN(id)) return res.status(400).json({ error: "Invalid ID" });
    const post = await prisma.post.findUnique({
      where: { id },
      include: {
        User: true,
        Category: true,
        comments: {
          include: { User: true },
        },
      },
    });
    if (!post) return res.status(404).json({ error: "Post not found" });
    res.status(200).json(post);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to fetch post" });
  }
};

export const createPost = async (req: Request, res: Response) => {
  try {
    const { title, content, userId, categoryId } = req.body;
    if (!title || !content || !userId) {
      return res
        .status(400)
        .json({ error: "title, content, and userId are required" });
    }
    const post = await prisma.post.create({
      data: {
        title,
        content,
        userId: parseInt(userId),
        categoryId: categoryId ? parseInt(categoryId) : null,
      },
    });
    res.status(201).json(post);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to create post" });
  }
};

export const updatePost = async (req: Request, res: Response) => {
  try {
    const id = parseInt(req.params.id);
    const { title, content, categoryId } = req.body;
    if (isNaN(id)) return res.status(400).json({ error: "Invalid ID" });
    const updatedPost = await prisma.post.update({
      where: { id },
      data: {
        title: title || undefined,
        content: content || undefined,
        categoryId: categoryId ? parseInt(categoryId) : undefined,
      },
    });
    res.status(200).json(updatedPost);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to update post" });
  }
};
export const deletePost = async (req: Request, res: Response) => {
  try {
    const id = parseInt(req.params.id);
    if (isNaN(id)) return res.status(400).json({ error: "Invalid ID" });
    await prisma.post.delete({ where: { id } });
    res.status(200).json({ message: "Post deleted successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to delete post" });
  }
};