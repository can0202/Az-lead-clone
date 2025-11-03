import dayjs from 'dayjs';
import AdvancedFormat from 'dayjs/plugin/advancedFormat'; // load on demand
import relativeTime from 'dayjs/plugin/relativeTime'; // load on demand
import localizedFormat from 'dayjs/plugin/localizedFormat'; // load on demand

dayjs.extend(localizedFormat);
dayjs.extend(AdvancedFormat); // use plugin
dayjs.extend(relativeTime); // use plugin

export const getDateObject = (dateObject?: string | dayjs.Dayjs) => {
  if (dateObject) return dayjs(dateObject);
  return dayjs();
};

export const getCurrentMonthDate = (date: number, format = 'MMM DD,YYYY') => {
  if (date) return dayjs().date(date).format(format);

  return dayjs().format(format);
};

export const getFormattedDate = (
  dateObject?: string | dayjs.Dayjs,
  format = 'MMM DD,YYYY',
) => {
  if (dateObject) return dayjs(dateObject).format(format);
  return '';
};

export const timeFromNow = (date: string) => {
  const timestamp = dayjs(date).format('X');
  const newDate = dayjs.unix(Number(timestamp));
  return dayjs(newDate).fromNow();
};

export const getCurrentTime = () => {
  const now = new Date();
  // Lấy ra ngày tháng định dạng hhmmssddmmyyyy
  const padZero = (num) => num.toString().padStart(2, '0');

  const hh = padZero(now.getHours());
  const mm = padZero(now.getMinutes());
  const ss = padZero(now.getSeconds());
  const dd = padZero(now.getDate());
  const MM = padZero(now.getMonth() + 1); // Tháng trong JS bắt đầu từ 0 nên cần +1
  const yyyy = now.getFullYear();

  return `${hh}${mm}${ss}${dd}${MM}${yyyy}`;
};

export const getDateTime = () => {
  const now = new Date();
  const padZero = (num) => num.toString().padStart(2, '0');
  const dd = padZero(now.getDate());
  const MM = padZero(now.getMonth() + 1); // Tháng trong JS bắt đầu từ 0 nên cần +1
  const yyyy = now.getFullYear();
  const format = `${dd}${MM}${yyyy}`; // Định dạng dd/mm/yyyy
  return format;
};

export const getTimeFromNow = (date: string) => {
  const timestamp = dayjs(date).format('X');
  const newDate = dayjs.unix(Number(timestamp));
  return dayjs(newDate).fromNow();
};
