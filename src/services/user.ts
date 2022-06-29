export const usersFilterOptions = () => {
  const data = require('../mock-data/usersGridFilterOptions.json');
  return { status: true, ...data };
};

export const usersGridData = (filters: []) => {
  const data = require('../mock-data/usersGridData.json');
  return { status: true, ...data };
};
