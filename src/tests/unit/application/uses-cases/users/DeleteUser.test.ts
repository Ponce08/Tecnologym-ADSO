import { DeleteUser } from '../../../../../application/uses-cases/user/DeleteUser';
import { User } from '../../../../../domain/entities/User';
import { IUserRepository } from '../../../../../domain/repositories/UserRepository.interface';

describe('DeleteUser', () => {
  let deleteUser: DeleteUser;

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

  beforeEach(() => {
    jest.clearAllMocks();

    deleteUser = new DeleteUser(userRepository);
  });

  it('debe eliminar un usuario correctamente', async () => {
    const user = new User(
      userId,
      'Yonathan',
      'Ponce',
      'test@example.com',
      'hashed_password',
      true,
      'Cliente',
    );

    // Simular usuario encontrado
    userRepository.findById.mockResolvedValue(user);

    // Simular eliminación
    userRepository.delete.mockResolvedValue(undefined);

    // Ejecutar caso de uso
    const result = await deleteUser.execute(userId);

    // Verificar resultado
    expect(result).toBeUndefined();

    // Verificar búsqueda
    expect(userRepository.findById).toHaveBeenCalledTimes(1);
    expect(userRepository.findById).toHaveBeenCalledWith(userId);

    // Verificar eliminación
    expect(userRepository.delete).toHaveBeenCalledTimes(1);
    expect(userRepository.delete).toHaveBeenCalledWith(userId);
  });

  it('debe lanzar error si el usuario no existe', async () => {
    // Simular usuario no encontrado
    userRepository.findById.mockResolvedValue(null);

    await expect(deleteUser.execute(userId)).rejects.toMatchObject({
      statusCode: 404,
      code: 'USER_NOT_FOUND',
    });

    // Verificar búsqueda
    expect(userRepository.findById).toHaveBeenCalledTimes(1);
    expect(userRepository.findById).toHaveBeenCalledWith(userId);

    // No debe intentar eliminar
    expect(userRepository.delete).not.toHaveBeenCalled();
  });
});
