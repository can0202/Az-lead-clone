// 'use client';
import { Tooltip } from 'antd';
import { TooltipPlacement } from 'antd/lib/tooltip';

export const getStringFromHtml = (htmlContent: string) => {
  return htmlContent.replace(/(<([^>]+)>)/gi, '');
};

export const generateUniqueID = () => {
  return `v1-${Date.now()}-${Math.floor(Math.random() * (9e12 - 1)) + 1e12}`;
};

export const ellipsisLines = (
  content: string,
  placement: TooltipPlacement = 'top',
) => {
  if (content) {
    return (
      <Tooltip placement={placement} title={content}>
        <div
          style={{
            display: 'block',
            width: '100%',
            maxWidth: 250,
            textOverflow: 'ellipsis',
            overflow: 'hidden',
            whiteSpace: 'nowrap',
          }}
        >
          {content}
          {content.length > 40 && '...'}
        </div>
      </Tooltip>
    );
  } else {
    return handleNullValue(content);
  }
};

export const handleNullValue = (value: string | null) => {
  if (value === null) {
    return '-';
  } else {
    return value;
  }
};

export const formatCurrency = (
  value: number,
  currencyFormat: {
    language: string;
    currency: string;
  },
  decimalDigits: number,
) => {
  return new Intl.NumberFormat(currencyFormat?.language || 'en-IN', {
    style: 'currency',
    currency: currencyFormat?.currency || 'INR',
    minimumFractionDigits: decimalDigits,
    maximumFractionDigits: decimalDigits,
  }).format(value);
};

export const getBrowserFingerprint = () => {
  const userAgent = navigator.userAgent; // Browser user agent
  const platform = navigator.platform; // Operating system/platform
  const language = navigator.language; // Browser language
  const screenResolution = window.screen.width + 'x' + window.screen.height; // Screen resolution
  const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone; // Timezone
  const plugins = Array.from(navigator.plugins)
    .map((plugin) => plugin.name)
    .join(','); // Browser plugins

  // Combine the data to create a "fingerprint"
  const fingerprintData = `${userAgent} | ${platform} | ${language} | ${screenResolution} | ${timezone} | ${plugins}`;

  // Hash the fingerprint data to make it a unique identifier
  return hashString(fingerprintData);
};

export const hashString = (str) => {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = (hash << 5) - hash + char;
    hash = hash & hash; // Convert to 32bit integer
  }
  return hash.toString();
};
