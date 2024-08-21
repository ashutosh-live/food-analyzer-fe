'use strict';
export const SAVED_MSG = 'Saved';
export const USER_MSG = {
  ENTER_PASSWORD: 'Please enter password',
  ENTER_CURRENT_PASSWORD: 'Please enter current password',
  ENTER_CONFIRM_PASSWORD: 'Please confirm password',
  ENTER_EMAIL: 'Please enter email',
  INVALID_EMAIL: 'Please enter a valid email',
  ENTER_FIRST_NAME: 'Please enter first name',
  ENTER_LAST_NAME: 'Please enter last name',
  ENTER_PHONE: 'Please enter phone number',
  ENTER_ADDRESS: 'Please enter address',
  INVALID_ADDRESS:
    'Address length should be more than 5 character & less than 250 character',
  PASSWORD_NO_MATCH: 'Password and confirm password does not match',
  VALID_PASSWORD:
    'At least 6 characters, 1 letter, 1 digit & 1 special character(@$.!%*#?&)',
  EMPTY_SPACE_NO: 'Empty spaces are not allowed',
  ONLY_ALPHABETS: 'Only alphabets are allowed',
  CHAR_LIMIT_20: 'Only 20 characters allowed',
  DIGIT_LIMIT_10: '10 digits are required',
  ENTER_OTP: 'Please enter OTP',
  INVALID_OTP: 'Invalid OTP; 6 digits required',
  PASSWORD_LENGTH: 'Password Must be at least 6 characters long.',
  //PASSWORD_ALPHABETS: 'Password must contain at least one capital letter.',
  PASSWORD_NO_SPACE: 'Password should not contain white space.',
  PASSWORD_NUMBER: 'Password must contain at least one number.',
  PASSWORD_SPECIAL_CHAR:
    'Password must contain at least one special characters (@$.!%*#?&)',
  INVALID_ROLE:
    "Failed to log in. This user don't have access for Food Analyser",
  EMAIL_ALREADY_EXIST: 'Email already exist',
};

export const PLANT_MSG = {
  ENTER_COMMAN_NAME: 'Please enter the common name',
  ENTER_SCIENTIFIC_NAME: 'Please enter the Scientific name',
  ENTER_FAMILY_NAME: 'Please enter the Family name',
  ENTER_EDIBLE_PARTS: 'Please enter the Edible parts',
  ENTER_EDIBLE_USES: 'Please enter the Edible uses',
  MARK_COMPLETE: 'Are you sure you want to Mark Complete ?',
  MARK_REWORK_PENDING: 'Are you sure you want to Mark Rework Pending ?',
  SELECT_PART: 'Please select plant part',
  SELECT_FORM: 'Please select form',
  ENTER_PREPARATION: 'Please enter preparation',
  PREPARATION_COUNT: 'Preparation should be more than 20 character',
  LEAVE_UNSAVED: 'Are you sure you want to leave? Unsaved changes may be lost.',
  SELECT_FUNCTIONALITY: 'Please select functionality',
  ENTER_BIO_ACTIVE_COMPOUNDS: 'Please enter Bio Active Compounds',
  ENTER_SOURCE_LINK: 'Please select Source link',
  ENTER_EXPLAINATION: 'Please select Explanation',
};

export const ADDITIVE_MSG = {
  ENTER_ADD_NAME: 'Please enter the additive name',
  MARK_COMPLETE: 'Are you sure you want to Mark Complete ?',
  MARK_REWORK_PENDING: 'Are you sure you want to Mark Rework Pending ?',
  LEAVE_UNSAVED: 'Are you sure you want to leave? Unsaved changes may be lost.',
  ENTER_SYNONYM: 'Please enter the Synonym',
  SELECT_LANGUAGE: 'Please select the language',
  NOT_START_WITH_NUMBER: 'Synonym should not start with number',
  NOT_CONTAIN_SPECIAL_CHAR: 'Synonym should not contain special character',
  ADDITIVE_NOT_START_WITH_NUMBER: 'Synonym should not start with number',
  ADDITIVE_NOT_CONTAIN_SPECIAL_CHAR:
    'Synonym should not contain special character',
  LINK_PREPARTION: 'Are you sure you want to Link Preparation ?',
};

export const PROP_MSG = {
  NUMBER: ' can only be numeric value',
  DECIMAL: ' can only be decimal value upto 2 places',
  RANGE: ' can be in range with the format min - max',
  TEXT: ' can be text only',
};
