import { useState, useEffect } from 'react';

const useResize = (targetWidth: any) => {
  const [isMatch, setIsMatch] = useState(window.innerWidth <= targetWidth);

  useEffect(() => {
    const handleResize = () => {
      setIsMatch(window.innerWidth <= targetWidth);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, [targetWidth]);

  return isMatch;
};

export default useResize;
