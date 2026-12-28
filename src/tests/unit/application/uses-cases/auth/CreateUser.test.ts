import { CreateUser } from '../../../../../application/uses-cases/auth/CreateUser';
import { Role } from '../../../../../domain/entities/Role';
import { User } from '../../../../../domain/entities/User';
import { IRoleRepository } from '../../../../../domain/repositories/RoleRepository.interface';
import { IUserRepository } from '../../../../../domain/repositories/UserRepository.interface';
import { IPasswordService } from '../../../../../domain/services/PasswordService.interface';

describe('CreateUser', () => {
  let createUser: CreateUser;

  // Mocks
  const userRepository: jest.Mocked<IUserRepository> = {
    findByEmail: jest.fn(),
    findById: jest.fn(),
    findAll: jest.fn(),
    create: jest.fn(),
    update: jest.fn(),
    delete: jest.fn(),
  };

  const roleRepository: jest.Mocked<IRoleRepository> = {
    findByName: jest.fn(),
  };

  const passwordService: jest.Mocked<IPasswordService> = {
    hash: jest.fn(),
    compare: jest.fn(),
  };

  // Datos de prueba
  const userData = {
    firstName: 'Yonathan',
    lastName: 'Ponce',
    email: 'test@example.com',
    password: 'Password123',
    roleName: 'Cliente',
  };

  beforeEach(() => {
    jest.clearAllMocks();

    createUser = new CreateUser(
      userRepository,
      roleRepository,
      passwordService,
    );
  });

  it('debe crear un usuario correctamente', async () => {
    const role = new Role('role-1', 'Cliente');

    const hashedPassword = 'hashed_password';

    const createdUser = new User(
      'user-1',
      userData.firstName,
      userData.lastName,
      userData.email,
      hashedPassword,
      true,
      role.name,
    );

    userRepository.findByEmail.mockResolvedValue(null);
    roleRepository.findByName.mockResolvedValue(role);
    passwordService.hash.mockResolvedValue(hashedPassword);
    userRepository.create.mockResolvedValue(createdUser);

    const result = await createUser.execute(userData);

    // Resultado
    expect(result).toEqual(createdUser);

    // Verificar búsqueda del usuario
    expect(userRepository.findByEmail).toHaveBeenCalledTimes(1);
    expect(userRepository.findByEmail).toHaveBeenCalledWith(userData.email);

    // Verificar búsqueda del rol
    expect(roleRepository.findByName).toHaveBeenCalledTimes(1);
    expect(roleRepository.findByName).toHaveBeenCalledWith(userData.roleName);

    // Verificar encriptación
    expect(passwordService.hash).toHaveBeenCalledTimes(1);
    expect(passwordService.hash).toHaveBeenCalledWith(userData.password);

    // Verificar creación del usuario
    expect(userRepository.create).toHaveBeenCalledTimes(1);
    expect(userRepository.create).toHaveBeenCalledWith({
      ...userData,
      password: hashedPassword,
      role,
    });

    // Verificar que la contraseña original no se almacene
    expect(userRepository.create).not.toHaveBeenCalledWith(
      expect.objectContaining({
        password: userData.password,
      }),
    );
  });

  it('debe lanzar error si el correo ya está registrado', async () => {
    const existingUser = new User(
      'user-1',
      userData.firstName,
      userData.lastName,
      userData.email,
      'existing_password',
      true,
      'Cliente',
    );

    userRepository.findByEmail.mockResolvedValue(existingUser);

    await expect(createUser.execute(userData)).rejects.toMatchObject({
      statusCode: 409,
      code: 'EMAIL_ALREADY_EXISTS',
    });

    expect(userRepository.findByEmail).toHaveBeenCalledTimes(1);
    expect(roleRepository.findByName).not.toHaveBeenCalled();
    expect(passwordService.hash).not.toHaveBeenCalled();
    expect(userRepository.create).not.toHaveBeenCalled();
  });

  it('debe lanzar error si el rol no existe', async () => {
    userRepository.findByEmail.mockResolvedValue(null);
    roleRepository.findByName.mockResolvedValue(null);

    await expect(createUser.execute(userData)).rejects.toMatchObject({
      statusCode: 404,
      code: 'ROLE_NOT_EXISTS',
    });

    expect(userRepository.findByEmail).toHaveBeenCalledTimes(1);
    expect(roleRepository.findByName).toHaveBeenCalledTimes(1);
    expect(passwordService.hash).not.toHaveBeenCalled();
    expect(userRepository.create).not.toHaveBeenCalled();
  });
});
