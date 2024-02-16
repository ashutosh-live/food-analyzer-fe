import { ADDITIVE_MSG, USER_MSG } from './messages';

export const validatePassword = (password: string) => {
  const alphabetRegExp = /(?=.*?[a-zA-Z])/;
  const digitsRegExp = /(?=.*?[0-9])/;
  const specialCharRegExp = /(?=.*?[@$.!%*#?&])/;
  const minLengthRegExp = /.{6,}/;
  const whiteSpaceRegExp = /\s/g;
  const passwordLength = password.length;
  const alphabetPassword = alphabetRegExp.test(password);
  const digitsPassword = digitsRegExp.test(password);
  const specialCharPassword = specialCharRegExp.test(password);
  const minLengthPassword = minLengthRegExp.test(password);
  const whiteSpacePassword = whiteSpaceRegExp.test(password);

  let passwordErrorMsg = '';
  let isValidPassword = false;
  const message = USER_MSG.VALID_PASSWORD;

  if (passwordLength === 0) {
    passwordErrorMsg = USER_MSG.ENTER_PASSWORD;
  } else if (whiteSpacePassword) {
    passwordErrorMsg = USER_MSG.EMPTY_SPACE_NO;
  } else if (!alphabetPassword) {
    passwordErrorMsg = message;
  } else if (!digitsPassword) {
    passwordErrorMsg = message;
  } else if (!specialCharPassword) {
    passwordErrorMsg = message;
  } else if (!minLengthPassword) {
    passwordErrorMsg = message;
  } else {
    isValidPassword = true;
  }

  return { passwordErrorMsg, isValidPassword };
};

export const validateEmail = (email: string) => {
  const emailRegex = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;
  if (!emailRegex.test(email)) {
    return false;
  } else {
    return true;
  }
};

export const validateName = (name: string) => {
  const nameRegx = /^[a-zA-Z ]*$/;
  const lengthRegExp = /^[a-zA-Z ]{0,20}$/;

  let nameError = '';
  let isNameValid = false;

  if (!nameRegx.test(name)) {
    nameError = USER_MSG.ONLY_ALPHABETS;
  } else if (!lengthRegExp.test(name)) {
    nameError = USER_MSG.CHAR_LIMIT_20;
  } else {
    isNameValid = true;
  }

  return { nameError, isNameValid };
};

export const validatePhone = (phoneNumber: string) => {
  const phoneRegex = /^[0-9]{0}$|^[0-9]{10}$|^[0]/;

  let phoneError = '';
  let isValidPhone = false;
  if (!phoneRegex.test(phoneNumber)) {
    phoneError = USER_MSG.DIGIT_LIMIT_10;
  } else {
    isValidPhone = true;
  }

  return { phoneError, isValidPhone };
};

export const validateAddress = (address: string) => {
  const addresslength = address.trim().length;
  let addressError = '';
  let isAddressValid = false;

  if (addresslength > 0 && (addresslength < 6 || addresslength > 250)) {
    addressError = USER_MSG.INVALID_ADDRESS;
  } else {
    isAddressValid = true;
  }

  return { addressError, isAddressValid };
};

export const validateOTP = (otp: string) => {
  const otpRegex = /^[0-9]{6,6}$/;
  let otpError = '';
  let isValidOtp = false;
  if (!otp) {
    otpError = USER_MSG.ENTER_OTP;
  } else if (!otpRegex.test(otp)) {
    otpError = USER_MSG.INVALID_OTP;
  } else {
    isValidOtp = true;
  }

  return { otpError, isValidOtp };
};

export const validateSynonym = (value: string) => {
  const synonymRegex = /^[)(a-zA-Z 0-9_-]*$/;
  const notNumberRegex = /^[0-9].*$/;
  value = value && value.trim();
  let synonymError = '';
  let isValidSynonym = false;
  if (!value) {
    synonymError = ADDITIVE_MSG.ENTER_SYNONYM;
  } else if (notNumberRegex.test(value)) {
    synonymError = ADDITIVE_MSG.NOT_START_WITH_NUMBER;
  } else if (!synonymRegex.test(value)) {
    synonymError = ADDITIVE_MSG.NOT_CONTAIN_SPECIAL_CHAR;
  } else {
    isValidSynonym = true;
  }

  return { synonymError, isValidSynonym };
};

export const validateProperty = (value: string, type: string) => {
  const negativePositiveRegex = /^-?\d*(\.(\d{1,2})?)?$/;
  const rangeRegex = /^\d*(\.(\d{1,2})?)?-?\d*(\.(\d{1,2})?)?$/;
  const numberRegex = /^\d+$/;
  const decimalRegex = /^\d*(\.(\d{1,2})?)?$/;
  const decimalUpTo3Places = /^\d*(\.(\d{1,3})?)?$/;
  value = value && value.trim();
  if (type === 'number') {
    return numberRegex.test(value);
  } else if (type === 'decimalNegativePositive') {
    return negativePositiveRegex.test(value);
  } else if (type === 'range') {
    return rangeRegex.test(value);
  } else if (type === 'decimal') {
    return decimalRegex.test(value);
  } else if (type === 'decimal3') {
    return decimalUpTo3Places.test(value);
  }
  return true;
};

export const validateAdditiveName = (value: string) => {
  const additiveRegex = /^[a-zA-Z0-9\s]*$/;
  const notNumberRegex = /^[0-9].*$/;
  value = value && value.trim();
  let additiveError = '';
  let isValidAdditiveName = false;
  if (!value) {
    additiveError = ADDITIVE_MSG.ENTER_ADD_NAME;
  } else if (notNumberRegex.test(value)) {
    additiveError = ADDITIVE_MSG.ADDITIVE_NOT_START_WITH_NUMBER;
  } else if (!additiveRegex.test(value)) {
    additiveError = ADDITIVE_MSG.ADDITIVE_NOT_CONTAIN_SPECIAL_CHAR;
  } else {
    isValidAdditiveName = true;
  }
  return { additiveError, isValidAdditiveName };
};
