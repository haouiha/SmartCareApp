/**
 * Thai national ID (บัตรประจำตัวประชาชน) checksum validation.
 * Weights 13-2 are applied to digits 1-12; the 13th digit must equal (11 - sum%11) % 10.
 */
export const validateThaiId = (id: string): boolean => {
  if (id.length !== 13 || !/^\d{13}$/.test(id)) return false;
  let sum = 0;
  for (let i = 0; i < 12; i++) {
    sum += parseInt(id[i], 10) * (13 - i);
  }
  return parseInt(id[12], 10) === (11 - (sum % 11)) % 10;
};
