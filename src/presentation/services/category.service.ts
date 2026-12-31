import { CategoryModel } from '../../data';
import { CustomError, UserEntity } from '../../domain';
import { CreateCategoryDto } from '../../domain/dtos/category/create-category.dto';
import { PaginationDto } from '../../domain/dtos/pagination.dto';



export class CategoryService{
    constructor(){}

    public async createCategory(createCategoryDto: CreateCategoryDto, user: UserEntity){
        const categoryExist = await CategoryModel.findOne({name: createCategoryDto.name});
        if(categoryExist) throw CustomError.badRequest('Category al ready exists');
        
        try{
            const category = new CategoryModel({
                ...createCategoryDto,
                user: user.id
            });

            await category.save();
            
            return {
                id: category.id,
                name: category.name,
                availible: category.availible
            }
        }catch(error){
            throw CustomError.internalServer(`${error}`);
        }
    }
    
    public async getCategories(page: number, limit: number) {
    const safePage = Number.isFinite(page) && page > 0 ? Math.floor(page) : 1;
    const safeLimit = Number.isFinite(limit) && limit > 0 ? Math.min(Math.floor(limit), 100) : 10;
    const skip = (safePage - 1) * safeLimit;

    const [categories, total] = await Promise.all([
      CategoryModel.find()
        .skip(skip)
        .limit(safeLimit)
        .sort({ _id: 1 })
        .lean(),
      CategoryModel.countDocuments(),
    ]);

    const totalPages = total === 0 ? 0 : Math.ceil(total / safeLimit);

    return {
      page: safePage,
      limit: safeLimit,
      total,
      totalPages,
      hasNextPage: safePage < totalPages,
      hasPrevPage: totalPages > 0 && safePage > 1,
      data: categories,
    };
  }
}
