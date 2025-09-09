# matools-validate 🇮🇳

A comprehensive TypeScript validation library for Indian identifiers including Phone numbers, IFSC codes, PAN, GSTIN, Aadhaar, and Pincodes.

[![npm version](https://badge.fury.io/js/matools-validate.svg)](https://badge.fury.io/js/matools-validate)
[![License](https://img.shields.io/badge/License-Apache%202.0-blue.svg)](https://opensource.org/licenses/Apache-2.0)

## Features

- ✅ **Phone Number Validation**: Validates Indian mobile numbers with operator detection
- ✅ **IFSC Code Validation**: Validates Indian Financial System Codes with bank identification
- ✅ **PAN Validation**: Validates Permanent Account Numbers
- ✅ **GSTIN Validation**: Validates Goods and Services Tax Identification Numbers with state detection
- ✅ **Aadhaar Validation**: Validates Aadhaar numbers (format validation)
- ✅ **Pincode Lookup**: Validates and looks up postal codes with location data
- ✅ **TypeScript Support**: Full TypeScript definitions included
- ✅ **Zero Dependencies**: Lightweight with minimal external dependencies

## Installation

```bash
npm install matools-validate
```

## Usage

### ES6/TypeScript

```typescript
import { 
  validatePhone, 
  validateIFSC, 
  validatePAN, 
  validateGSTIN, 
  validateAadhaar, 
  lookupPincode 
} from 'matools-validate';

// Phone validation
const phoneResult = validatePhone('+919876543210');
console.log(phoneResult);
// { valid: true, operator: 'Airtel', type: 'mobile', formatted: '+91 98765 43210' }

// IFSC validation
const ifscResult = validateIFSC('SBIN0001234');
console.log(ifscResult);
// { valid: true, bankCode: 'SBIN', branchCode: '001234', bankName: 'State Bank of India', formatted: 'SBIN0001234' }

// PAN validation
const panResult = validatePAN('ABCDP1234A');
console.log(panResult);
// { valid: true }

// GSTIN validation
const gstinResult = validateGSTIN('27ABCDP1234A1Z1');
console.log(gstinResult);
// { valid: true, stateCode: '27', stateName: 'Maharashtra', panNumber: 'ABCDP1234A', ... }

// Aadhaar validation
const aadhaarResult = validateAadhaar('123456789012');
console.log(aadhaarResult);
// { valid: true }

// Pincode lookup
const pincodeResult = lookupPincode('560001');
console.log(pincodeResult);
// { valid: true, district: 'Bangalore Urban', state: 'Karnataka' }
```

### CommonJS

```javascript
const { validatePhone, validateIFSC, validatePAN } = require('matools-validate');

const result = validatePhone('9876543210');
console.log(result);
```

## API Reference

### Phone Validation

```typescript
validatePhone(number: string): PhoneValidationResult
```

**Parameters:**
- `number` (string): Phone number to validate (with or without country code)

**Returns:**
```typescript
{
  valid: boolean;
  operator?: string;        // 'Airtel', 'Jio', 'Vi', 'Unknown'
  type?: string;           // Phone number type
  formatted?: string;      // Formatted phone number
}
```

### IFSC Validation

```typescript
validateIFSC(ifsc: string): IFSCValidationResult
```

**Parameters:**
- `ifsc` (string): IFSC code to validate

**Returns:**
```typescript
{
  valid: boolean;
  bankCode?: string;       // 4-letter bank code
  branchCode?: string;     // 6-character branch code
  bankName?: string;       // Full bank name
  formatted?: string;      // Formatted IFSC code
}
```

### PAN Validation

```typescript
validatePAN(pan: string): ValidationResult
```

**Parameters:**
- `pan` (string): PAN number to validate

**Returns:**
```typescript
{
  valid: boolean;
}
```

### GSTIN Validation

```typescript
validateGSTIN(gstin: string): GSTINValidationResult
```

**Parameters:**
- `gstin` (string): GSTIN to validate

**Returns:**
```typescript
{
  valid: boolean;
  stateCode?: string;      // 2-digit state code
  stateName?: string;      // Full state name
  panNumber?: string;      // Embedded PAN number
  entityNumber?: string;   // Entity number
  checkDigit?: string;     // Check digit
  formatted?: string;      // Formatted GSTIN
}
```

### Aadhaar Validation

```typescript
validateAadhaar(aadhaar: string): ValidationResult
```

**Parameters:**
- `aadhaar` (string): Aadhaar number to validate

**Returns:**
```typescript
{
  valid: boolean;
}
```

### Pincode Lookup

```typescript
lookupPincode(pincode: string): PincodeResult
```

**Parameters:**
- `pincode` (string): Pincode to lookup

**Returns:**
```typescript
{
  valid: boolean;
  district?: string;       // District name
  state?: string;         // State name
}
```

## Supported Banks (IFSC)

- State Bank of India (SBIN)
- HDFC Bank (HDFC)
- ICICI Bank (ICIC)
- Axis Bank (AXIS)
- Punjab National Bank (PUNB)
- Union Bank of India (UBIN)
- Canara Bank (CNRB)
- Bank of Baroda (BARB)

## Development

```bash
# Install dependencies
npm install

# Build the project
npm run build

# Run tests
npm run test

# Development mode with watch
npm run dev
```

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

This project is licensed under the Apache-2.0 License - see the [LICENSE](LICENSE) file for details.

## Disclaimer

This library provides format validation only. For production use with sensitive data like Aadhaar numbers, additional verification through official APIs is recommended.

## Support

If you find this library useful, please ⭐ star the repository!

For issues and feature requests, please use the [GitHub Issues](https://github.com/Mathrusoft/matools-validate/issues) page.
