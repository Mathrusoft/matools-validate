export function validateAadhaar(aadhaar: string) {
    const regex = /^\d{12}$/;
    return { valid: regex.test(aadhaar) };
  }
  