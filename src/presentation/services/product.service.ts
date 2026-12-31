import {ProductModel} from "../../data";
import {CreateProductDto, CustomError} from "../../domain";


export class ProductService{
    constructor(){}

    public async createProduct(createProductDto: CreateProductDto){
        const productExist = await ProductModel.findOne({name: createProductDto.name});
        if(productExist) throw CustomError.badRequest('Product already exists');

        try{
            const product = new ProductModel({
                ...createProductDto
            });
            await product.save();
            return product;
        }catch(error){
            throw CustomError.internalServer(`${error}`);
        }
    }

    public async getProducts(page: number, limit: number){
        const [products, total] = await Promise.all([
            ProductModel.find().skip(page).limit(limit).sort({_id: 1}).populate('user').populate('category'),
            ProductModel.countDocuments()
        ]);

        const totalPages = Math.ceil(total / limit);

        return {
            page,
            limit, 
            total,
            totalPages,
            hasNextPage: page < totalPages,
            hasPrevPage: page > 1,
            data: products
        }
    }
}
