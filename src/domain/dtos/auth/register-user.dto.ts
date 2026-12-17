import { regularExp } from "../../../config";



export class RegisterUserDto {
    /** @example "John Doe" */
  public name: string;

  /** @example "user@example.com" */
  public email: string;

  /** @example "123456" */
  public password: string;

  constructor(name: string, email: string, password: string) {
    this.name = name;
    this.email = email;
    this.password = password;
  }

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