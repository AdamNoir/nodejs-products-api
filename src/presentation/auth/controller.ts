import { Body, Controller, Get, Path, Post, Response, Route, SuccessResponse, Tags } from 'tsoa';
import { CustomError, LoginUserDto, RegisterUserDto } from '../../domain';
import { AuthService } from '../services/auth.service';

export interface RegisterRequestBody {
    /** @example "John Doe" */
    name: string;
    /** @example "user@example.com" */
    email: string;
    /** @example "123456" */
    password: string;
}

export interface LoginRequestBody {
    /** @example "user@example.com" */
    email: string;
    /** @example "123456" */
    password: string;
}

export interface UserResponse {
    id: string;
    name: string;
    email: string;
    emailValidated: boolean;
    role: string[];
    img?: string;
}

export interface AuthResponse {
    user: UserResponse;
    token: string;
}

export interface ErrorResponse {
    error: string;
}

@Route('auth')
@Tags('Auth')
export class AuthController extends Controller {
    constructor(
        public readonly authService: AuthService = new AuthService()
    ) {
        super();
    }

    /**
     * Register a new user
     */
    @Post('register')
    @SuccessResponse('201', 'User registered successfully')
    @Response<ErrorResponse>(400, 'Bad request / validation error')
    @Response<ErrorResponse>(500, 'Internal server error')
    public async registerUser(@Body() body: RegisterRequestBody): Promise<AuthResponse> {
        const [error, registerUserDto] = RegisterUserDto.create(body);

        if (error) {
            throw CustomError.badRequest(error);
        }

        const result = await this.authService.registerUser(registerUserDto!);
        this.setStatus(201);
        return result as AuthResponse;
    }

    /**
     * Login user
     */
    @Post('login')
    @SuccessResponse('201', 'User logged in successfully')
    @Response<ErrorResponse>(400, 'Bad request / validation error')
    @Response<ErrorResponse>(403, 'Password not correct')
    @Response<ErrorResponse>(404, 'User not found')
    @Response<ErrorResponse>(500, 'Internal server error')
    public async loginUser(@Body() body: LoginRequestBody): Promise<AuthResponse> {
        const [error, loginUserDto] = LoginUserDto.create(body);

        if (error) {
            throw CustomError.badRequest(error);
        }

        const result = await this.authService.loginUser(loginUserDto!);
        this.setStatus(201);
        return result as AuthResponse;
    }

    /**
     * Validate user email
     * @param token Email validation token
     */
    @Get('validate-email/{token}')
    @SuccessResponse('200', 'Email validation response')
    @Response<ErrorResponse>(400, 'Invalid or missing token')
    @Response<ErrorResponse>(500, 'Internal server error')
    public async validateEmail(@Path() token: string): Promise<string> {
        void token;
        return 'validate email';
    }
}
