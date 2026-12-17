import { Router } from "express";
import { RegisterRoutes } from "../generated/routes";

export class AppRoutes {
    static get routes(): Router {
        const router = Router();
        RegisterRoutes(router);
        return router;
    }
}
