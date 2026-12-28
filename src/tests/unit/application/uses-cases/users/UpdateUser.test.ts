import { UpdateUser } from '../../../../../application/uses-cases/user/UpdateUser';
import { User } from '../../../../../domain/entities/User';
import {
  IUserRepository,
  UpdateUserData,
} from '../../../../../domain/repositories/UserRepository.interface';

describe('UpdateUser', () => {
  let updateUser: UpdateUser;

  // Mock
  const userRepository: jest.Mocked<IUserRepository> = {
    findByEmail: jest.fn(),
    findById: jest.fn(),
    findAll: jest.fn(),
    create: jest.fn(),
    update: jest.fn(),
    delete: jest.fn(),
  };

  // Datos de prueba
  const userId = 'user-1';

  const userData: UpdateUserData = {
    firstName: 'Yonathan actualizado',
    lastName: 'Ponce',
  };

  beforeEach(() => {
    jest.clearAllMocks();

    updateUser = new UpdateUser(userRepository);
  });

  it('debe actualizar un usuario correctamente', async () => {
    const user = new User(
      userId,
      'Yonathan',
      'Ponce',
      'test@example.com',
      'hashed_password',
      true,
      'Cliente',
    );

    const updatedUser = new User(
      userId,
      userData.firstName!,
      userData.lastName!,
      'test@example.com',
      'hashed_password',
      true,
      'Cliente',
    );

    // Simular usuario encontrado
    userRepository.findById.mockResolvedValue(user);

    // Simular actualización
    userRepository.update.mockResolvedValue(updatedUser);

    // Ejecutar caso de uso
    const result = await updateUser.execute(userId, userData);

    // Verificar resultado
    expect(result).toEqual(updatedUser);

    // Verificar búsqueda
    expect(userRepository.findById).toHaveBeenCalledTimes(1);
    expect(userRepository.findById).toHaveBeenCalledWith(userId);

    // Verificar actualización
    expect(userRepository.update).toHaveBeenCalledTimes(1);
    expect(userRepository.update).toHaveBeenCalledWith(userId, userData);
  });

  it('debe lanzar error si el usuario no existe', async () => {
    // Simular usuario no encontrado
    userRepository.findById.mockResolvedValue(null);

    await expect(updateUser.execute(userId, userData)).rejects.toMatchObject({
      statusCode: 404,
      code: 'USER_NOT_FOUND',
    });

    // Verificar búsqueda
    expect(userRepository.findById).toHaveBeenCalledTimes(1);
    expect(userRepository.findById).toHaveBeenCalledWith(userId);

    // No debe intentar actualizar
    expect(userRepository.update).not.toHaveBeenCalled();
  });
});
