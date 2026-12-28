import { AppError } from '../../../../application/errors/AppError';

describe('AppError', () => {
  it('debe crear un error con los valores predeterminados', () => {
    const error = new AppError('Error interno');

    expect(error).toBeInstanceOf(Error);
    expect(error.name).toBe('AppError');
    expect(error.message).toBe('Error interno');
    expect(error.statusCode).toBe(500);
    expect(error.code).toBe('INTERNAL_SERVER_ERROR');
  });

  it('debe crear un error con valores personalizados', () => {
    const error = new AppError('Usuario no encontrado', 404, 'USER_NOT_FOUND');

    expect(error.name).toBe('AppError');
    expect(error.message).toBe('Usuario no encontrado');
    expect(error.statusCode).toBe(404);
    expect(error.code).toBe('USER_NOT_FOUND');
  });
});
