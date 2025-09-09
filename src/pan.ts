export function validatePAN(pan: string) {
    const regex = /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/;
    return { valid: regex.test(pan.toUpperCase()) };
  }
  