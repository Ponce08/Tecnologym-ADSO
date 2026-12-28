import { DomainError } from '../../../../domain/errors/DomainError';

describe('DomainError', () => {
  it('debe crear un error con el mensaje y código correspondientes', () => {
    const message = 'El precio no puede ser negativo';
    const code = 'INVALID_PRODUCT_PRICE';

    const error = new DomainError(message, code);

    expect(error.message).toBe(message);
    expect(error.code).toBe(code);
    expect(error.name).toBe('DomainError');
  });

  it('debe ser una instancia de Error', () => {
    const error = new DomainError('Stock insuficiente', 'INSUFFICIENT_STOCK');

    expect(error).toBeInstanceOf(Error);
    expect(error).toBeInstanceOf(DomainError);
  });
});
