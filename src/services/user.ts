export const plantsFilterOptions = () => {
  const data = require('../mock-data/usersGridFilterOptions.json');
  return { status: true, ...data };
};

export const plantsGridData = (filters: []) => {
  const data = require('../mock-data/usersGridData.json');
  return { status: true, ...data };
};
