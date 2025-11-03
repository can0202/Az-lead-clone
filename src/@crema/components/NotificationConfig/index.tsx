import dynamic from 'next/dynamic';

const NotificationConfig = () => {
  const Config = dynamic(() => import('./Config'), { ssr: false });
  return <Config></Config>;
};

export default NotificationConfig;
