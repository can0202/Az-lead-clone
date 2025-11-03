import sanitizeHtml from 'sanitize-html';
import dayjs from 'dayjs';

/**
 * Sanitize Content
 * @param content any
 * @returns content any
 */
export const sanitizeContent = (content: any) => {
  if (typeof content === 'string') {
    return sanitizeHtml(content);
  }

  return content;
};

export const isRequestSuccessful = (code: number) => {
  return code >= 200 && code <= 204;
};

export const isEmptyObject = (obj = {}) => {
  for (const key in obj) {
    if (obj?.hasOwnProperty(key)) {
      return false;
    }
  }
  return true;
};
