const pincodeData: Record<string, { district: string; state: string }> = {
    "560001": { district: "Bangalore Urban", state: "Karnataka" },
    "110001": { district: "New Delhi", state: "Delhi" }
  };
  
  export function lookupPincode(pincode: string) {
    const data = pincodeData[pincode];
    return data ? { valid: true, ...data } : { valid: false };
  }
  