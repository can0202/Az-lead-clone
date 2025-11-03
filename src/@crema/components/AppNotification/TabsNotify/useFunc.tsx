import { useState } from 'react';

const useTabsNotify = () => {
  const [activeKey, setActiveKey] = useState<string>('0');
  return {
    activeKey,
    setActiveKey,
  };
};
export default useTabsNotify;
