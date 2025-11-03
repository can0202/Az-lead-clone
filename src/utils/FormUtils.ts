import { FormInstance } from 'antd';

export const checkValidateForm = (
  form: FormInstance,
  optionalFields: string[],
): boolean => {
  const currentFormData = form.getFieldsValue();
  if (Object.keys(currentFormData).length === 0) {
    return false;
  }
  const error: Array<any> = form.getFieldsError() || [];

  for (let i = 0; i < error.length; i++) {
    if (error[i].errors[0]) {
      return false;
    }
  }
  const requiredFields =
    Object.keys(currentFormData).length - optionalFields.length;
  const hasData: string[] = [];
  Object.keys(currentFormData).forEach((key) => {
    if (!optionalFields.includes(key) && currentFormData[key]) {
      hasData.push(key);
    }
  });
  return hasData.length === requiredFields;
};

export const isNullOrUndefinedOrEmpty = (value: any) => {
  return value === undefined || value === null || value === '';
};

export const addLeadingZeros = (num, totalLength) => {
  return String(num).padStart(totalLength, '0');
};

export const convertInputToNumber = (value) => {
  if (value) {
    const numberString = value.replace(/\D/g, '');
    return numberString;
  }
};
