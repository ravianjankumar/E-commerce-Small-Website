import express from "express";

import { createProduct, deleteProduct, getProducts, updateProduct } from '../controllers/product.controller.js';

const router = express.Router();

router.get("/", getProducts);
router.post("/", createProduct);//patch for updating some fields and put for updating all the fields 
router.put("/:id", updateProduct); 
router.delete("/:id", deleteProduct);

export default router;