import { GetUserById } from '../../../../../application/uses-cases/user/GetUserById';
import { User } from '../../../../../domain/entities/User';
import { IUserRepository } from '../../../../../domain/repositories/UserRepository.interface';

describe('GetUserById', () => {
  let getUserById: GetUserById;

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

    getUserById = new GetUserById(userRepository);
  });

  it('debe obtener un usuario correctamente', async () => {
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

    // Ejecutar caso de uso
    const result = await getUserById.execute(userId);

    // Verificar resultado
    expect(result).toEqual(user);

    // Verificar búsqueda
    expect(userRepository.findById).toHaveBeenCalledTimes(1);
    expect(userRepository.findById).toHaveBeenCalledWith(userId);
  });

  it('debe lanzar error si el usuario no existe', async () => {
    // Simular usuario no encontrado
    userRepository.findById.mockResolvedValue(null);

    await expect(getUserById.execute(userId)).rejects.toMatchObject({
      statusCode: 404,
      code: 'USER_NOT_FOUND',
    });

    // Verificar búsqueda
    expect(userRepository.findById).toHaveBeenCalledTimes(1);
    expect(userRepository.findById).toHaveBeenCalledWith(userId);
  });
});
