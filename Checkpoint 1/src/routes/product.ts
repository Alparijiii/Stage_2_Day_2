import express from "express";
import { getProduct, getProducts, createProduct, updateProduct, deleteProduct} from "../controllers/product";
import { createUser, getUsers } from "../controllers/user";

export const router = express.Router()

router.post('/users', createUser)
router.get('/users', getUsers)

router.get("/products", getProducts);
router.get("/product/:id", getProduct);
router.post("/product", createProduct);
router.put("/product/:id", updateProduct);
router.delete("/product/:id", deleteProduct);

export default router;