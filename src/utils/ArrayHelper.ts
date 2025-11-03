const CheckEqualFirstValue = (
  firstArr: { label: string; value: string }[],
  secondArr: { label: string; value: string }[],
) => {
  if (!firstArr || !secondArr) return true;
  if (firstArr?.length !== secondArr?.length) return false;
  const first = firstArr[0]?.value;
  const second = secondArr[0]?.value;
  return first === second;
};

const CheckEqual = (
  firstArr: { label: string; value: string }[],
  secondArr: { label: string; value: string }[],
) => {
  if (!firstArr || !secondArr) return true;
  if (firstArr.length !== secondArr.length) return false;
  const firstValues = firstArr?.map((item) => item?.value);
  const secondValues = secondArr?.map((item) => item?.value);
  return firstValues?.toString() === secondValues?.toString();
};

const SwapElements = (arr: Array<any>, index1: number, index2: number) => {
  [arr[index1], arr[index2]] = [arr[index2], arr[index1]];
  return arr;
};

const GetOptionsUniqueByKey = (arr: Array<any>, key: string) => {
  if (!arr?.length) return [];
  const arrayUniqueByKey = [
    ...new Map(arr.map((item) => [item[key], item])).values(),
  ];
  return arrayUniqueByKey;
};

export const CheckEqualObjectArr = (
  firstArr: Array<any>,
  secondArr: Array<any>,
) => {
  if (firstArr.length !== secondArr.length) return false;
  for (let i = 0; i < firstArr.length; i++) {
    if (JSON.stringify(firstArr[i]) !== JSON.stringify(secondArr[i]))
      return false;
  }
  return true;
};

const ConvertArrayToString = (
  input: Record<string, any>,
): Record<string, any> => {
  return Object.entries(input).reduce(
    (acc, [key, value]) => {
      acc[key] = Array.isArray(value) ? value.join(', ') : value;
      return acc;
    },
    {} as Record<string, any>,
  );
};

const ArrayHelper = {
  CheckEqualFirstValue,
  CheckEqual,
  SwapElements,
  GetOptionsUniqueByKey,
  ConvertArrayToString,
};

export default ArrayHelper;
