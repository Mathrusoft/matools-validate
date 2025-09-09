// GSTIN (Goods and Services Tax Identification Number) validation
const stateCodeMap: Record<string, string> = {
  "01": "Jammu and Kashmir",
  "02": "Himachal Pradesh", 
  "03": "Punjab",
  "04": "Chandigarh",
  "05": "Uttarakhand",
  "06": "Haryana",
  "07": "Delhi",
  "08": "Rajasthan",
  "09": "Uttar Pradesh",
  "10": "Bihar",
  "11": "Sikkim",
  "12": "Arunachal Pradesh",
  "13": "Nagaland",
  "14": "Manipur",
  "15": "Mizoram",
  "16": "Tripura",
  "17": "Meghalaya",
  "18": "Assam",
  "19": "West Bengal",
  "20": "Jharkhand",
  "21": "Odisha",
  "22": "Chattisgarh",
  "23": "Madhya Pradesh",
  "24": "Gujarat",
  "25": "Daman and Diu",
  "26": "Dadra and Nagar Haveli",
  "27": "Maharashtra",
  "28": "Andhra Pradesh",
  "29": "Karnataka",
  "30": "Goa",
  "31": "Lakshadweep",
  "32": "Kerala",
  "33": "Tamil Nadu",
  "34": "Puducherry",
  "35": "Andaman and Nicobar Islands",
  "36": "Telangana",
  "37": "Andhra Pradesh (New)"
};

export function validateGSTIN(gstin: string) {
  // GSTIN format: 15 characters
  // First 2: State Code
  // Next 10: PAN of legal entity
  // Next 1: Entity Number (1-9, A-Z)
  // Next 1: Default Z
  // Last 1: Check digit
  const regex = /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/;
  
  if (!regex.test(gstin.toUpperCase())) {
    return { valid: false };
  }

  const stateCode = gstin.substring(0, 2);
  const panNumber = gstin.substring(2, 12);
  const entityNumber = gstin.substring(12, 13);
  const checkDigit = gstin.substring(14, 15);
  
  const stateName = stateCodeMap[stateCode] || "Unknown State";

  return {
    valid: true,
    stateCode,
    stateName,
    panNumber,
    entityNumber,
    checkDigit,
    formatted: gstin.toUpperCase()
  };
}
