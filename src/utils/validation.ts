export const validatePassword = (password: string) => {
  console.log(password);
  const alphabetRegExp = /(?=.*?[a-zA-Z])/;
  const digitsRegExp = /(?=.*?[0-9])/;
  const specialCharRegExp = /(?=.*?[@$.!%*#?&])/;
  const minLengthRegExp = /.{6,}/;
  const passwordLength = password.length;
  const alphabetPassword = alphabetRegExp.test(password);
  const digitsPassword = digitsRegExp.test(password);
  const specialCharPassword = specialCharRegExp.test(password);
  const minLengthPassword = minLengthRegExp.test(password);

  let passwordErrorMsg = '';
  let isValidPassword = false;
  if (passwordLength === 0) {
    passwordErrorMsg = 'Please enter Password.';
  } else if (!alphabetPassword) {
    passwordErrorMsg = 'At least one Alphabet';
  } else if (!digitsPassword) {
    passwordErrorMsg = 'At least one digit';
  } else if (!specialCharPassword) {
    passwordErrorMsg = 'At least one Special Character @$.!%*#?&';
  } else if (!minLengthPassword) {
    passwordErrorMsg = 'At least minumum 6 characters';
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
