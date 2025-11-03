import { SelectOptionProps, OptionValuesProps } from 'types/object';

const isEmpty = (
  obj: any,
  optionalFields: string[] = ['page', 'pageSize'],
): boolean => {
  // Create a copy of the object to avoid mutating the original
  const objectCopy = { ...obj };

  // Remove optional fields from the object copy
  optionalFields.forEach((key) => {
    delete objectCopy[key];
  });

  // Check if any remaining property in the object copy is not empty
  return Object.values(objectCopy).every((value: any) => {
    // Check for empty conditions
    if (Array.isArray(value)) {
      return value.length === 0; // Array is empty
    }
    return (
      value === null || value === undefined || value === false || value === '' // Null, undefined, false, or empty string
    );
  });
};

const ShallowEqual = (object1: object, object2: object) => {
  const keys1 = Object.keys(object1);
  const keys2 = Object.keys(object2);

  if (keys1.length !== keys2.length) {
    return false;
  }

  for (const key of keys1) {
    if (object1[key] !== object2[key]) {
      return false;
    }
  }

  return true;
};

export const GetOptionByCodeName = (data: { name: string; code: string }) => {
  const option: { label: string; value: string }[] = data?.code
    ? [
        {
          ...data,
          label: data.name || data.code,
          value: data.code,
        },
      ]
    : [];
  return option;
};

export const getOptionsByValues = (data: OptionValuesProps[]) => {
  const options: SelectOptionProps[] = data?.map((item) => {
    return {
      ...item,
      label: item.name,
      value: item.code,
    };
  });
  return options || [];
};

export const getInventoryOptionsByValues = (data: Array<any>) => {
  const options: Array<any> = data?.map((item) => {
    return {
      ...item,
      label: `${item.productCode} - ${item.name || item?.productCode}`,
      value: item.code,
    };
  });
  return options || [];
};

export const getSelectAllOptionsByValues = (
  data: OptionValuesProps[],
  other?: boolean,
) => {
  const options: SelectOptionProps[] = [{ label: 'Tất cả', value: '' }];
  if (other) options.push({ label: 'Chưa cập nhật', value: '-1' });
  data?.map((item) => {
    options.push({
      // ...item,
      label: item.name,
      value: item.code,
    });
  });

  return options || [];
};

const ObjectHelper = {
  isEmpty,
  ShallowEqual,
};

export default ObjectHelper;
