export const ConvertToNumber = (value: any) => {
  if (value) {
    const numberString = value.toString().replace(/\D/g, '');
    return numberString;
  }
};

export const NumberFormat = (value: any) => {
  return String(value).replace(/(.)(?=(\d{3})+$)/g, '$1,');
};
