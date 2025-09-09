// IFSC (Indian Financial System Code) validation
const bankCodes: Record<string, string> = {
  "SBIN": "State Bank of India",
  "HDFC": "HDFC Bank",
  "ICIC": "ICICI Bank",
  "AXIS": "Axis Bank",
  "PUNB": "Punjab National Bank",
  "UBIN": "Union Bank of India",
  "CNRB": "Canara Bank",
  "BARB": "Bank of Baroda"
};

export function validateIFSC(ifsc: string) {
  // IFSC format: 4 letters (bank code) + 0 + 6 alphanumeric characters
  const regex = /^[A-Z]{4}0[A-Z0-9]{6}$/;
  
  if (!regex.test(ifsc.toUpperCase())) {
    return { valid: false };
  }

  const bankCode = ifsc.substring(0, 4);
  const branchCode = ifsc.substring(5);
  const bankName = bankCodes[bankCode] || "Unknown Bank";

  return {
    valid: true,
    bankCode,
    branchCode,
    bankName,
    formatted: ifsc.toUpperCase()
  };
}
