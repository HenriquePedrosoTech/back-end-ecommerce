import { Router } from 'express';
import { pool } from '../database/connection';
import { ProductPgRepository } from '../repositories/pg/product.repository';
import { CategoryPgRepository } from '../repositories/pg/category.repository';
import { ProductService } from '../services/product.services';
import { ProductController } from '../controllers/product.controller';
import { validate } from '../middleware/validate.middleware';
import { authMiddleware } from '../middleware/auth.middleware';
import { authorize } from '../middleware/authorize.middleware';
import {
  createProductSchema,
  updateProductSchema,
  productParamsSchema,
  productQueryPaginationSchema,
} from '../schemas/product.schemas';

const router = Router();
const productRepository = new ProductPgRepository(pool);
const categoryRepository = new CategoryPgRepository(pool);
const productService = new ProductService(productRepository, categoryRepository);
const productController = new ProductController(productService);

// ---- Rotas públicas ----
router.get('/', validate(productQueryPaginationSchema, "query"), (req, res) => productController.findAll(req, res));
router.get('/:id', validate(productParamsSchema, "params"), (req, res) => productController.findById(req, res));

// ---- Rotas protegidas (somente admin) ----
router.post(
  '/',
  authMiddleware,
  authorize("admin"),
  validate(createProductSchema, "body"),
  (req, res) => productController.create(req, res),
);

router.put(
  '/:id',
  authMiddleware,
  authorize("admin"),
  validate(productParamsSchema, "params"),
  validate(updateProductSchema, "body"),
  (req, res) => productController.update(req, res),
);

router.delete(
  '/:id',
  authMiddleware,
  authorize("admin"),
  validate(productParamsSchema, "params"),
  (req, res) => productController.delete(req, res),
);

export { router as productRouter };