import { Request, Response } from 'express';
import { LoginUser } from '../../application/uses-cases/auth/LoginUser';
import { CreateUser } from '../../application/uses-cases/auth/CreateUser';

export class AuthController {
  constructor(
    private readonly registerUser: CreateUser,
    private readonly loginUser: LoginUser,
  ) {}

  register = async (req: Request, res: Response): Promise<void> => {
    const { password, ...result } = await this.registerUser.execute({
      ...req.body,
      roleName: 'Cliente',
    });

    res.status(201).json({
      message: 'Usuario registrado correctamente.',
      success: true,
      result,
    });
  };

  login = async (req: Request, res: Response): Promise<void> => {
    const result = await this.loginUser.execute(req.body);

    res
      .status(200)
      .json({ message: 'Inicio de sesión exitoso.', success: true, result });
  };
}
