import { Router } from 'express';
import { CategoryController } from "../controllers/category.controller";
import { validate } from "../middleware/validate.middleware";
import { 
    createCategorySchema, 
    categoryParamsSchema, 
    categoryQueryPaginationSchema 
} from "../schemas/category.schemas";

const router = Router();
const categoryController = new CategoryController();

// GET /category (valida page e size na query)
router.get('/', validate(categoryQueryPaginationSchema, "query"), (req, res) => categoryController.findAll(req, res));

// GET /category/:id (valida o UUID nos parâmetros)
router.get('/:id', validate(categoryParamsSchema, "params"), (req, res) => categoryController.findById(req, res));

// POST /category (valida os dados de criação no body)
router.post('/', validate(createCategorySchema, "body"), (req, res) => categoryController.create(req, res));

// PUT /category/:id (valida o ID nos parâmetros e os dados de atualização no body)
router.put('/:id', validate(categoryParamsSchema, "params"), validate(createCategorySchema, "body"), (req, res) => categoryController.update(req, res));

// DELETE /category/:id (valida o UUID nos parâmetros)
router.delete('/:id', validate(categoryParamsSchema, "params"), (req, res) => categoryController.delete(req, res));

export { router as categoryRouter };