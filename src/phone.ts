import { parsePhoneNumberFromString } from "libphonenumber-js";

const operatorPrefixes: Record<string, string> = {
  "9876": "Airtel",
  "8765": "Jio", 
  "7654": "Vi"
};

export function validatePhone(number: string) {
  const phoneNumber = parsePhoneNumberFromString(number, "IN");
  if (!phoneNumber || !phoneNumber.isValid()) return { valid: false };

  const prefix = phoneNumber.nationalNumber.slice(0, 4);
  const operator = operatorPrefixes[prefix] || "Unknown";

  return {
    valid: true,
    operator,
    type: phoneNumber.getType(),
    formatted: phoneNumber.formatInternational()
  };
}
