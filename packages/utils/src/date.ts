export const toIso = (value: Date | string): string => {
  return (value instanceof Date ? value : new Date(value)).toISOString();
};
