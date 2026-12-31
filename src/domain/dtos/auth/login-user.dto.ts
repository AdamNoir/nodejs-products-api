import { regularExp } from "../../../config";


export class LoginUserDto{
    constructor(
        public email: string,
        public password: string
    ){}

    static create(object: {[key:string]:any}): [string | undefined, LoginUserDto | undefined]{
        const {email, password} = object;

        if(!email) return ['missing email', undefined];
        if(!regularExp.emailRegex.test(email)) return ['email not valid', undefined];
        if(!password) return ['missing password', undefined];

        return [undefined, new LoginUserDto(email, password)];
    }
}
