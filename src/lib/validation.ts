export const Validators = {
  required: (value: string, fieldName = 'This field') =>
    value.trim().length === 0 ? `${fieldName} is required.` : null,

  email: (value: string) => {
    if (!value.trim()) return 'Email is required.';
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) ? null : 'Please enter a valid email address.';
  },

  password: (value: string) =>
    value.length < 6 ? 'Password must be at least 6 characters long.' : null,

  minLength: (value: string, min: number, fieldName = 'Field') =>
    value.trim().length < min ? `${fieldName} must be at least ${min} characters.` : null,

  maxLength: (value: string, max: number, fieldName = 'Field') =>
    value.trim().length > max ? `${fieldName} must not exceed ${max} characters.` : null,

  percentage: (value: string | number) => {
    const num = Number(value);
    if (isNaN(num)) return 'Progress must be a number.';
    if (num < 0 || num > 100) return 'Progress must be between 0 and 100.';
    return null;
  },
};
