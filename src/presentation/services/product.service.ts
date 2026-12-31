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

        const safePage = Number.isFinite(page) && page > 0 ? Math.floor(page) : 1;
        const safeLimit = Number.isFinite(limit) && limit > 0 ? Math.min(Math.floor(limit), 100) : 10;
        const skip = (safePage - 1) * safeLimit;

        const [products, total] = await Promise.all([
        ProductModel.find()
            .skip(skip)
            .limit(safeLimit)
            .sort({ _id: 1 })
            .populate('user')
            .populate('category')
            .lean(),
            ProductModel.countDocuments(),
        ]);

        const totalPages = total === 0 ? 0 : Math.ceil(total / safeLimit);

        return {
        page: safePage,
        limit: safeLimit,
        total,
        totalPages,
        hasNextPage: safePage < totalPages,
        hasPrevPage: totalPages > 0 && safePage > 1,
        data: products,
        };
    }
}
