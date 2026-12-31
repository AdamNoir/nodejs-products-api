
import { Request, Response } from "express"
import { CreateCategoryDto, CustomError } from "../../domain";
import { CategoryService } from "../services/category.service";
import { PaginationDto } from "../../domain";

export class CategoryController{
    constructor(
        private readonly categoryService: CategoryService
    ){}

    private handleError = (error: unknown, res: Response) => {
        if (error instanceof CustomError) {
            return res.status(error.statusCode).json({ error: error.message });
        }

        console.error(error);
        return res.status(500).json({ error: "Internal server error" });
    };

    public createCategory = async(req: Request, res: Response) => {
        const [error, createCategoryDto] = CreateCategoryDto.create(req.body);
        if (error) throw res.status(400).json({ error });
        
        try {
            const category = await this.categoryService.createCategory(createCategoryDto!, req.body.user);
            return res.status(201).json(category);
        } catch (error) {
            return this.handleError(error, res);
        }
    }

    public getCategory = async(req: Request, res: Response) => {
        const { page = 1, limit = 10 } = req.query;
        const [error, paginationDto] = PaginationDto.create(Number(page), Number(limit));

        if (error || !paginationDto) {
            res.status(400).json({ error });
            return;
        }

        try{
            const categories = await this.categoryService.getCategories( 
                paginationDto.page,
                paginationDto.limit,
            );
            return res.status(200).json(categories);
        }catch(error){
            return this.handleError(error, res);
        }
        
    }

    public getCategoryById = async(req: Request, res: Response) => {
        return 'getCategoryById'
    }

    public updateCategory = async(req: Request, res: Response) => {
        return 'updateCategory'
    }

    public deleteCategory = async(req: Request, res: Response) => {
        return 'deleteCategory'
    }
}
