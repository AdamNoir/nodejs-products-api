import { regularExp } from "../../../config";



export class RegisterUserDto {
    constructor(
        public name: string,
        public email: string,
        public password: string
    ){}

    static create(object: {[key:string]:any}): [string | undefined, RegisterUserDto | undefined] {
        const {name, email, password} = object;

        if(!name) return ['missing name', undefined];
        if(!email) return ['missing email', undefined];
        if(!regularExp.emailRegex.test(email)) return ['email not valid', undefined];
        if(!password) return ['missing password', undefined];
        if(!regularExp.passwordRegex.test(password)) return ['password not valid', undefined];


        return [undefined, new RegisterUserDto(name, email, password)];
    }
}