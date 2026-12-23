import { Request, Response } from 'express';
import { GetUsers } from '../../application/uses-cases/user/GetUsers';
import { GetUserById } from '../../application/uses-cases/user/GetUserById';
import { UpdateUser } from '../../application/uses-cases/user/UpdateUser';
import { DeleteUser } from '../../application/uses-cases/user/DeleteUser';
import { CreateUser } from '../../application/uses-cases/auth/CreateUser';

export class UserController {
  constructor(
    private readonly getUsers: GetUsers,
    private readonly getUserById: GetUserById,
    private readonly updateUser: UpdateUser,
    private readonly deleteUser: DeleteUser,
    private readonly createUser: CreateUser,
  ) {}

  create = async (req: Request, res: Response): Promise<void> => {
    const user = await this.createUser.execute(req.body);

    res
      .status(201)
      .json({ message: 'Usuario creado correctamente', success: true, user });
  };

  getAll = async (req: Request, res: Response): Promise<void> => {
    const users = await this.getUsers.execute();

    const result = users.map(({ password, ...data }) => data);

    res.status(200).json({
      message: 'Usuarios consultados correctamente',
      success: true,
      result,
    });
  };

  getById = async (req: Request, res: Response): Promise<void> => {
    const { id } = req.params;

    const { password, ...user } = await this.getUserById.execute(String(id));

    res.status(200).json({
      message: 'Usuario consultado correctamente',
      success: true,
      user,
    });
  };

  update = async (req: Request, res: Response): Promise<void> => {
    const { id } = req.params;

    const user = await this.updateUser.execute(String(id), req.body);

    res.status(200).json({
      message: 'Usuario actualizado correctamente',
      success: true,
      user,
    });
  };

  delete = async (req: Request, res: Response): Promise<void> => {
    const { id } = req.params;

    await this.deleteUser.execute(String(id));

    res.status(200).json({
      message: 'Usuario eliminado correctamente',
      success: true,
    });
  };
}
