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
  const message = `At least 6 characters, 1 letter, 1 digit & 1 special character(@$.!%*#?&)`;

  if (passwordLength === 0) {
    passwordErrorMsg = 'Please enter password';
  } else if (whiteSpacePassword) {
    passwordErrorMsg = 'Empty spaces are not allowed';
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
    nameError = 'only alphabets are allowed';
  } else if (!lengthRegExp.test(name)) {
    nameError = 'only 20 characters allowed';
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
    phoneError = '10 digits are required';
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
    addressError =
      'Address length should be more than 5 character & less than 250 character';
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
    otpError = 'Please enter OTP';
  } else if (!otpRegex.test(otp)) {
    otpError = 'Invalid OTP; 6 digits required';
  } else {
    isValidOtp = true;
  }

  return { otpError, isValidOtp };
};
