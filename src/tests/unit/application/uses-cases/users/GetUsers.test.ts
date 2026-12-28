import { GetUsers } from '../../../../../application/uses-cases/user/GetUsers';
import { User } from '../../../../../domain/entities/User';
import { IUserRepository } from '../../../../../domain/repositories/UserRepository.interface';

describe('GetUsers', () => {
  let getUsers: GetUsers;

  // Mock
  const userRepository: jest.Mocked<IUserRepository> = {
    findByEmail: jest.fn(),
    findById: jest.fn(),
    findAll: jest.fn(),
    create: jest.fn(),
    update: jest.fn(),
    delete: jest.fn(),
  };

  beforeEach(() => {
    jest.clearAllMocks();

    getUsers = new GetUsers(userRepository);
  });

  it('debe obtener todos los usuarios correctamente', async () => {
    const users = [
      new User(
        'user-1',
        'Yonathan',
        'Ponce',
        'yonathan@example.com',
        'hashed_password',
        true,
        'Cliente',
      ),
      new User(
        'user-2',
        'Carlos',
        'Gomez',
        'carlos@example.com',
        'hashed_password',
        true,
        'Administrador',
      ),
    ];

    // Simular listado de usuarios
    userRepository.findAll.mockResolvedValue(users);

    // Ejecutar caso de uso
    const result = await getUsers.execute();

    // Verificar resultado
    expect(result).toEqual(users);

    // Verificar llamada al repositorio
    expect(userRepository.findAll).toHaveBeenCalledTimes(1);
    expect(userRepository.findAll).toHaveBeenCalledWith();
  });

  it('debe devolver un array vacío si no existen usuarios', async () => {
    // Simular listado vacío
    userRepository.findAll.mockResolvedValue([]);

    // Ejecutar caso de uso
    const result = await getUsers.execute();

    // Verificar resultado
    expect(result).toEqual([]);

    // Verificar llamada al repositorio
    expect(userRepository.findAll).toHaveBeenCalledTimes(1);
  });
});
