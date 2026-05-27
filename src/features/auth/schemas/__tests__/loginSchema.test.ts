import { loginSchema } from '../loginSchema';

const validate = (value: string) => loginSchema.isValid({ identifier: value });

describe('loginSchema', () => {
  it('should pass when given a 10-digit phone number', async () => {
    expect(await validate('0812345678')).toBe(true);
  });

  it('should pass when given a 13-digit Thai national ID with valid checksum', async () => {
    expect(await validate('1234567890121')).toBe(true);
  });

  it('should fail when checksum digit is wrong', async () => {
    expect(await validate('1234567890120')).toBe(false);
  });

  it('should fail when given a 9-digit number', async () => {
    expect(await validate('081234567')).toBe(false);
  });

  it('should fail when given a 14-digit number', async () => {
    expect(await validate('12345678901212')).toBe(false);
  });

  it('should fail when input is empty', async () => {
    expect(await validate('')).toBe(false);
  });

  it('should fail when input contains non-digit characters', async () => {
    expect(await validate('081234567a')).toBe(false);
  });
});
