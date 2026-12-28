import { LoginUser } from '../../../../../application/uses-cases/auth/LoginUser';
import { User } from '../../../../../domain/entities/User';
import { IUserRepository } from '../../../../../domain/repositories/UserRepository.interface';
import { IPasswordService } from '../../../../../domain/services/PasswordService.interface';
import { ITokenService } from '../../../../../domain/services/TokenService.interface.';

describe('LoginUser', () => {
  let loginUser: LoginUser;

  // Mocks
  const userRepository: jest.Mocked<IUserRepository> = {
    findByEmail: jest.fn(),
    findById: jest.fn(),
    findAll: jest.fn(),
    create: jest.fn(),
    update: jest.fn(),
    delete: jest.fn(),
  };

  const passwordService: jest.Mocked<IPasswordService> = {
    hash: jest.fn(),
    compare: jest.fn(),
  };

  const tokenService: jest.Mocked<ITokenService> = {
    generate: jest.fn(),
    verify: jest.fn(),
  };

  // Datos de prueba
  const loginData = {
    email: 'test@example.com',
    password: 'Password123',
  };

  beforeEach(() => {
    jest.clearAllMocks();

    loginUser = new LoginUser(userRepository, passwordService, tokenService);
  });

  it('debe iniciar sesión correctamente', async () => {
    // Usuario existente
    const user = new User(
      'user-1',
      'Yonathan',
      'Ponce',
      loginData.email,
      'hashed_password',
      true,
      'Cliente',
    );

    const token = 'jwt_token_test';

    // Configurar respuestas de los mocks
    userRepository.findByEmail.mockResolvedValue(user);

    passwordService.compare.mockResolvedValue(true);

    tokenService.generate.mockReturnValue(token);

    // Ejecutar caso de uso
    const result = await loginUser.execute(loginData);

    // Verificar resultado
    expect(result).toEqual({
      user,
      token,
    });

    // Verificar búsqueda del usuario
    expect(userRepository.findByEmail).toHaveBeenCalledTimes(1);
    expect(userRepository.findByEmail).toHaveBeenCalledWith(loginData.email);

    // Verificar comparación de contraseña
    expect(passwordService.compare).toHaveBeenCalledTimes(1);
    expect(passwordService.compare).toHaveBeenCalledWith(
      loginData.password,
      user.password,
    );

    // Verificar generación del token
    expect(tokenService.generate).toHaveBeenCalledTimes(1);
    expect(tokenService.generate).toHaveBeenCalledWith({
      sub: user.id,
      email: user.email,
      role: user.role,
    });
  });

  it('debe lanzar error si el correo no existe', async () => {
    // Simular que no se encuentra el usuario
    userRepository.findByEmail.mockResolvedValue(null);

    await expect(loginUser.execute(loginData)).rejects.toMatchObject({
      statusCode: 404,
      code: 'EMAIL_NOT_EXISTS',
    });

    // Verificar que se buscó el usuario
    expect(userRepository.findByEmail).toHaveBeenCalledTimes(1);
    expect(userRepository.findByEmail).toHaveBeenCalledWith(loginData.email);

    // Verificar que no se ejecutaron los siguientes procesos
    expect(passwordService.compare).not.toHaveBeenCalled();
    expect(tokenService.generate).not.toHaveBeenCalled();
  });

  it('debe lanzar error si la cuenta está deshabilitada', async () => {
    // Usuario con cuenta deshabilitada
    const inactiveUser = new User(
      'user-1',
      'Yonathan',
      'Ponce',
      loginData.email,
      'hashed_password',
      false,
      'Cliente',
    );

    userRepository.findByEmail.mockResolvedValue(inactiveUser);

    await expect(loginUser.execute(loginData)).rejects.toMatchObject({
      statusCode: 401,
      code: 'ACCOUNT_DISABLED',
    });

    // Verificar búsqueda del usuario
    expect(userRepository.findByEmail).toHaveBeenCalledTimes(1);
    expect(userRepository.findByEmail).toHaveBeenCalledWith(loginData.email);

    // No debe comparar la contraseña
    expect(passwordService.compare).not.toHaveBeenCalled();

    // No debe generar el token
    expect(tokenService.generate).not.toHaveBeenCalled();
  });

  it('debe lanzar error si la contraseña es incorrecta', async () => {
    const user = new User(
      'user-1',
      'Yonathan',
      'Ponce',
      loginData.email,
      'hashed_password',
      true,
      'Cliente',
    );

    // Simular usuario existente
    userRepository.findByEmail.mockResolvedValue(user);

    // Simular contraseña incorrecta
    passwordService.compare.mockResolvedValue(false);

    await expect(loginUser.execute(loginData)).rejects.toMatchObject({
      statusCode: 401,
      code: 'INCORRECT_PASSWORD_OR_EMAIL',
    });

    // Verificar búsqueda del usuario
    expect(userRepository.findByEmail).toHaveBeenCalledTimes(1);

    // Verificar comparación de contraseña
    expect(passwordService.compare).toHaveBeenCalledTimes(1);
    expect(passwordService.compare).toHaveBeenCalledWith(
      loginData.password,
      user.password,
    );

    // No debe generar el token
    expect(tokenService.generate).not.toHaveBeenCalled();
  });

  it('debe lanzar error si el usuario no tiene rol', async () => {
    const user = new User(
      'user-1',
      'Yonathan',
      'Ponce',
      loginData.email,
      'hashed_password',
      true,
      undefined,
    );

    // Simular usuario existente
    userRepository.findByEmail.mockResolvedValue(user);

    // Simular contraseña correcta
    passwordService.compare.mockResolvedValue(true);

    await expect(loginUser.execute(loginData)).rejects.toMatchObject({
      statusCode: 404,
      code: 'ROLE_NOT_EXISTS',
    });

    // Verificar búsqueda del usuario
    expect(userRepository.findByEmail).toHaveBeenCalledTimes(1);

    // Verificar comparación de contraseña
    expect(passwordService.compare).toHaveBeenCalledTimes(1);

    // No debe generar el token
    expect(tokenService.generate).not.toHaveBeenCalled();
  });
});
