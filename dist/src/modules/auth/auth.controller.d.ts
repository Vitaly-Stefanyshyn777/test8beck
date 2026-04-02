import { User } from '@prisma/client';
import { AuthService } from './auth.service';
import { AuthResponseDTO, LoginUserDTO, RegisterUserDTO } from './auth.dto';
export declare class AuthController {
    private readonly authService;
    constructor(authService: AuthService);
    login(user: LoginUserDTO, res: any): Promise<AuthResponseDTO>;
    register(user: RegisterUserDTO): Promise<User>;
    logout(res: any): void;
}
