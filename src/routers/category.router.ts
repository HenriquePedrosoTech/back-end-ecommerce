import { Router } from 'express';
import { CategoryController } from "../controllers/category.controller";
import { CategoryService } from "../services/category.services";
import { CategoryPgRepository } from "../repositories/pg/category.repository";
import { pool } from "../database/connection";
import { validate } from "../middleware/validate.middleware";
import { authMiddleware } from "../middleware/auth.middleware";
import { authorize } from "../middleware/authorize.middleware";
import {
    createCategorySchema,
    categoryParamsSchema,
    categoryQueryPaginationSchema
} from "../schemas/category.schemas";

const router = Router();
const categoryRepository = new CategoryPgRepository(pool);
const categoryService = new CategoryService(categoryRepository);
const categoryController = new CategoryController(categoryService);

// ---- Rotas públicas ----
router.get('/', validate(categoryQueryPaginationSchema, "query"), (req, res) => categoryController.findAll(req, res));
router.get('/:id', validate(categoryParamsSchema, "params"), (req, res) => categoryController.findById(req, res));

// ---- Rotas protegidas (somente admin) ----
router.post(
    '/',
    authMiddleware,
    authorize("admin"),
    validate(createCategorySchema, "body"),
    (req, res) => categoryController.create(req, res),
);

router.put(
    '/:id',
    authMiddleware,
    authorize("admin"),
    validate(categoryParamsSchema, "params"),
    validate(createCategorySchema, "body"),
    (req, res) => categoryController.update(req, res),
);

router.delete(
    '/:id',
    authMiddleware,
    authorize("admin"),
    validate(categoryParamsSchema, "params"),
    (req, res) => categoryController.delete(req, res),
);

export { router as categoryRouter };