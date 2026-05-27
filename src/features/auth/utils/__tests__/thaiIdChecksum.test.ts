import { validateThaiId } from '../thaiIdChecksum';

describe('validateThaiId', () => {
  it('should return true when ID has a valid checksum', () => {
    expect(validateThaiId('1234567890121')).toBe(true);
  });

  it('should return false when check digit is wrong', () => {
    expect(validateThaiId('1234567890120')).toBe(false);
  });

  it('should return false when input is 12 digits', () => {
    expect(validateThaiId('123456789012')).toBe(false);
  });

  it('should return false when input is 14 digits', () => {
    expect(validateThaiId('12345678901212')).toBe(false);
  });

  it('should return false when input contains non-digit characters', () => {
    expect(validateThaiId('123456789012a')).toBe(false);
  });

  it('should return false when all digits are zero', () => {
    expect(validateThaiId('0000000000000')).toBe(false);
  });

  it('should return true when ID is constructed with a correct check digit of 1', () => {
    // sum=0 for all-zero prefix → check=(11-0)%10=1 → valid: 0000000000001
    expect(validateThaiId('0000000000001')).toBe(true);
  });
});
