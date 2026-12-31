import { Request, Response } from "express";
import {CreateProductDto, CustomError} from "../../domain";
import {ProductService} from "../services/product.service";
import {PaginationDto} from "../../domain"

export class ProductController{
    constructor(
        private readonly productService: ProductService
    ){}

    private handleError = (error: unknown, res: Response) => {
        if (error instanceof CustomError){
            return res.status(error.statusCode).json({error: error.message});
        }
        console.log(error);
        return res.status(500).json({error: "Internal Server Error"});
    }

    public createProduct = async(req: Request, res: Response) => {
        const [error, createProductDto] = CreateProductDto.create({...req.body, user: req.body.user.id});
        if(error) throw res.status(400).json({error});
        
        try{
            const product = await this.productService.createProduct(createProductDto!);
            return res.status(201).json({product});
        }catch(error){
            throw this.handleError(error, res);
        }
    }

    public getProducts = async (req: Request, res: Response) => {
    const { page = 1, limit = 10 } = req.query;
    const [error, paginationDto] = PaginationDto.create(Number(page), Number(limit));

    if (error || !paginationDto) {
        res.status(400).json({ error });
        return;
    }

    try {
        const products = await this.productService.getProducts(
        paginationDto.page,
        paginationDto.limit,
        );
        return res.status(200).json({ products });
    } catch (err) {
        return this.handleError(err, res);
    }
    };

    public getProduct = async(req: Request, res: Response) => {
        const id = req.params.id;
        res.json(id);
    }

    public updateProduct = async(req: Request, res: Response) => {
        const id = req.params.id;
        res.json({contenido: id});
    }

    public deleteProduct = async(req: Request, res: Response) => {
        const id = req.params.id;
        res.json({contenido: id})
    }
}
