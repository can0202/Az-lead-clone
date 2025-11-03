import dayjs from 'dayjs';

import { dateTimeFormat } from 'shared/constants/AppConst';

export const convertDateToLocaleDate = (date: string) => {
  if (!date) return undefined;
  const sliceDate = date.slice(-10);
  const resultDate = sliceDate?.split('/').reverse().join('-');
  return resultDate;
};

export const getDateTimeString = (date: string, format?: string) => {
  if (!date) return '';
  const currFormat = format ? format : dateTimeFormat[4];
  return dayjs(date, dateTimeFormat[1]).format(currFormat);
};

export const getRangeTimeString = (
  startDate: string,
  endDate: string,
  format?: string,
) => {
  const currFormat = format ? format : dateTimeFormat[4];
  if (!startDate && !endDate) return;
  if (!endDate) return dayjs(startDate, dateTimeFormat[1]).format(currFormat);
  if (!startDate) return dayjs(endDate, dateTimeFormat[1]).format(currFormat);
  return `${dayjs(startDate, dateTimeFormat[1]).format(currFormat)} - ${dayjs(endDate, dateTimeFormat[1]).format(currFormat)}`;
};
export const getStartTimeString = (startDate: string, format?: string) => {
  const currFormat = format ? format : dateTimeFormat[4];
  if (!startDate) return;
  return `${dayjs(startDate, dateTimeFormat[1]).format(currFormat)}`;
};
export const getEndTimeString = (endDate: string, format?: string) => {
  const currFormat = format ? format : dateTimeFormat[4];
  if (!endDate) return;
  return `${dayjs(endDate, dateTimeFormat[1]).format(currFormat)}`;
};

export const endAfterStart = (startDate: string, endDate: string) => {
  return (
    new Date(startDate.split('/').reverse().join('/')) <=
    new Date(endDate.split('/').reverse().join('/'))
  );
};

export const formatTimeString = (dateTimeString: any) => {
  // Tách chuỗi thời gian thành các phần
  const [time, date] = dateTimeString?.split(' ');
  const [hours, minutes, seconds] = time?.split(':');
  return `${hours}:${minutes}`;
};

export const formatDate = (isoDate: string): string => {
  const date = new Date(isoDate);
  const day = String(date.getDate()).padStart(2, '0');
  const month = String(date.getMonth() + 1).padStart(2, '0'); // Tháng trong JavaScript bắt đầu từ 0
  const year = date.getFullYear();
  return `${day}/${month}/${year}`;
  // Sử dụng
  // const result = formatDate('2025-01-09T17:00:00.000Z');
  // console.log(result); // Output: "09/01/2025"
};
