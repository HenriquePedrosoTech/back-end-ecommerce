// src/routers/product.routes.ts
import { Router } from "express";
import { ProductController } from "../controllers/product.controller";

const productRouter = Router();
const productController = new ProductController();

productRouter.get("/", (req, res) => productController.findAll(req, res));
productRouter.get("/:id", (req, res) => productController.findById(req, res));
productRouter.post("/", (req, res) => productController.create(req, res));
productRouter.delete("/:id", (req, res) => productController.delete(req, res));

export default productRouter;