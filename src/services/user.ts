export const userDashboardCount = () => {
  const data = require('../mock-data/userDashboardCount.json');
  return { status: true, ...data };
};

export const usersFilterOptions = () => {
  const data = require('../mock-data/usersGridFilterOptions.json');
  return { status: true, ...data };
};

export const usersGridData = (filters: []) => {
  const data = require('../mock-data/usersGridData.json');
  return { status: true, ...data };
};
