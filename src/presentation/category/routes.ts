
import {Router} from 'express';
import { CategoryController } from './controller';
import { AuthMiddleware } from '../middlewares/auth.middleware';
import { CategoryService } from '../services/category.service';

export class CategoryRoutes{
    static get routes(): Router{
        const router = Router();
        
        const service = new CategoryService();
        const controller = new CategoryController(service);

        router.post('/', [AuthMiddleware.validateJWT],controller.createCategory);
        router.get('/', controller.getCategory);
        router.get('/:id', controller.getCategoryById);
        router.patch('/:id', controller.updateCategory);
        router.delete('/:id', controller.deleteCategory);

        return router;
    }
}