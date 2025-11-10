export const APP_TITLE = 'Admin Doctor Task Manager';
export const APP_LOGO = '/logo.svg';
export const API_BASE_URL = '/api';

export const URGENCY_LEVELS = {
  green: { label: 'Low', color: '#10b981', bgColor: 'bg-green-100', textColor: 'text-green-800' },
  yellow: { label: 'Medium', color: '#f59e0b', bgColor: 'bg-yellow-100', textColor: 'text-yellow-800' },
  orange: { label: 'High', color: '#f97316', bgColor: 'bg-orange-100', textColor: 'text-orange-800' },
};

export const PREDEFINED_TAGS = [
  'Employee Pay',
  'Complaints',
  'Clinical',
  'Court Case',
  'Field Task',
  'Repair',
  'Upgradation',
  'Pending Dues',
  'Other',
];

export const FONT_SIZES = {
  small: { label: 'Small', value: 'text-sm' },
  medium: { label: 'Medium', value: 'text-base' },
  large: { label: 'Large', value: 'text-lg' },
};
