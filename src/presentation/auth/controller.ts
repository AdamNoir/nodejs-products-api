import { Request, Response } from "express";
import { CustomError, LoginUserDto, RegisterUserDto } from "../../domain";
import { AuthService } from "../services/auth.service";

export class AuthController {
  constructor(public readonly authService: AuthService) {}

  private handleError = (error: unknown, res: Response) => {
    if (error instanceof CustomError) {
      return res.status(error.statusCode).json({ error: error.message });
    }

    console.error(error);
    return res.status(500).json({ error: "Internal server error" });
  };

  public registerUser = async (req: Request, res: Response) => {
    const [error, registerUserDto] = RegisterUserDto.create(req.body);

    if (error) throw res.status(400).json({ error });

    try {
      const user = await this.authService.registerUser(registerUserDto!);
      return res.status(201).json(user);
    } catch (error) {
      return this.handleError(error, res);
    }
  };

  public loginUser = async (req: Request, res: Response) => {
    const [error, loginUserDto] = LoginUserDto.create(req.body);

    if (error) throw res.status(400).json({ error });

    try {
      const user = await this.authService.loginUser(loginUserDto!);
      return res.status(201).json(user);
    } catch (error) {
      return this.handleError(error, res);
    }
  };

  public validateEmail = async (req: Request, res: Response) => {
    const token = req.params.token;
    try{
      await this.authService.validateEmail(token! as string);
      return res.status(201).json({message: 'email verificated'});
  }catch(error){
    return this.handleError(error, res);
  }
    
  };
}
