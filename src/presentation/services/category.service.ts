import { CategoryModel } from '../../data';
import { CustomError, UserEntity } from '../../domain';
import { CreateCategoryDto } from '../../domain/dtos/category/create-category.dto';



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

    public async getCategories(){
        const categories = await CategoryModel.find();
        return categories;
    }
}