import {Router} from "express";
import { ProductController } from "./controller";
import { AuthMiddleware } from "../middlewares/auth.middleware";
import { ProductService } from "../services/product.service";

export class ProductRoutes{
    static get routes(): Router{
         const router = Router();
        const service = new ProductService()    
         const controller = new ProductController(service);

        router.post('/', [AuthMiddleware.validateJWT],controller.createProduct);
        router.get('/', controller.getProducts);
        router.get('/:id', controller.getProduct);
        router.patch('/:id', controller.updateProduct);
        router.delete('/:id', controller.deleteProduct);

        return router;
    }
}
