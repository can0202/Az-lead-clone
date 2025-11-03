import defaultImage from 'assets/image/defaultImage.png';

export enum RoutePermittedRole {
  Admin = 'admin',
  User = 'user',
}
export const initialUrl = '/dashboard'; // this url will open after login

export const apiTimeout = 60000;
export const apiHeaders = {
  'Content-Type': 'application/json',
  Accept: '*/*',
  'Access-Control-Allow-Credentials': true,
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, PATCH, PUT, DELETE, OPTIONS',
  'Access-Control-Allow-Headers': 'Origin, Content-Type, X-Auth-Token, *',
  // 'Accept-Language': 'vi',
  'Content-Security-Policy': 'ALLOWALL',
  'Accept-Language': 'vi-VN,en;q=0.9',
};

export const pageSize = {
  CART: 24,
  PROPERTY: 8,
  INVENTORY: 10,
  INVENTORY_TABLE: 10,
  PROJECT: 10,
  SALES_PROGRAMS: 10,
  SALES_TRANSACTIONS: 10,
  LOAD_MORE: 20,
  DEFAULT: 20,
  KANBAN: 50,
};

export const dateTimeFormat = [
  'DD/MM/YYYY',
  'HH:mm:ss DD/MM/YYYY',
  'YYYY/MM/DD HH:mm:ss',
  'DD/MM',
  'HH:mm DD/MM/YYYY',
];

export const allowMultiLanguage =
  process.env.NEXT_PUBLIC_MULTILINGUAL === 'true';

export const currencyFormat = (number: any) => {
  let formattedNumber = 'err';
  formattedNumber = parseInt(number).toLocaleString('vi-VN');
  return formattedNumber;
};

export const isValidYoutubeURLVideo = (input: string): boolean => {
  const urlPattern: RegExp =
    /^(https?:\/\/)?(www\.)?(youtube\.com|youtu\.be)\/(watch\?v=[\w-]+|embed\/[\w-]+|v\/[\w-]+|shorts\/[\w-]+|playlist\?list=[\w-]+)(\S*)?$/;
  return urlPattern.test(input);
};

export const isTikTokURL = (input: string): boolean => {
  const urlPattern: RegExp =
    /^(https?:\/\/)?(www\.)?tiktok\.com\/(@[\w.-]+\/video\/\d+)(\?.*)?$/;
  return urlPattern.test(input);
};

export const nullLayoutRoute = ['/email/verification', '/qr/(\\w)+'];

export const formatTime = (seconds: number): string => {
  if (!seconds) return '';
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;
  return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`; // Đảm bảo giây luôn có 2 chữ số
};

export const allowedFileTypes = [
  'image/jpeg',
  'image/png',
  'image/jpg',
  'image/svg+xml',
];

export const maxFileSize = 20 * 1024 * 1024; // 20MB

export const maskHideEmail = (value: string) => {
  const [name, domain] = value?.split('@');
  return `****@${domain}`;
};
export const maskHidePhone = (value: string) => {
  const visibleDigits = value?.slice(-3);
  return `${'*'.repeat(value?.length - 3)}${visibleDigits}`;
};

export const replaceInvalidImage = (htmlString: any, fileAttachments: any) => {
  const parser = new DOMParser();
  const doc = parser.parseFromString(htmlString, 'text/html');
  const imgs = doc.querySelectorAll('img');

  imgs.forEach((img) => {
    const imageUrlWithoutParams = img.src?.split('?')[0];
    const isValid = fileAttachments?.some(
      (item: any) => item.url?.split('?')[0] === imageUrlWithoutParams,
    );

    if (!isValid) {
      img.src = defaultImage.src;
    }
  });

  return doc.body.innerHTML; // Trả lại HTML sau khi thay thế
};
