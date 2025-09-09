import { validateAadhaar } from "./aadhaar";
import { validateGSTIN } from "./gstin";
import { validateIFSC } from "./ifsc";
import { validatePAN } from "./pan";
import { validatePhone } from "./phone";
import { lookupPincode } from "./pincode";

function test() {

    console.log(validatePhone("9876543210"));
    console.log(validateIFSC("SBIN0001234"));
    console.log(validatePAN("ABCDP1234A"));
    console.log(validateGSTIN("27ABCDP1234A1Z1"));
    console.log(validateAadhaar("123456789012"));
    console.log(lookupPincode("560001"));
}

test()