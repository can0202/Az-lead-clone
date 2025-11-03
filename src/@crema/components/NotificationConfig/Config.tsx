import { notification } from 'antd';
import { messaging } from '../../../../src/firebase/firebaseConfig';
import { getToken, onMessage } from 'firebase/messaging';
import { useEffect } from 'react';
import { saveState } from 'utils/LocalStore';
import { useDispatch } from 'react-redux';
import { onReloadNotification } from 'redux/actions/Notification';

const Config = () => {
  const dispatch = useDispatch();
  const openNotification = (placement, payload) => {
    notification.info({
      message: `${payload.notification.title ?? 'Thông báo'}`,
      description: `${payload.notification.body ?? 'Nội dung thông báo'}`,
      // placement,
      duration: 5,
    });
  };
  const requestPermission = async () => {
    //requesting permission using Notification API
    const permission = await Notification.requestPermission();
    if (permission === 'granted') {
      await getToken(messaging, {
        vapidKey:
          'BA7x8yiYTDyHxS0UImkwGg6FpvSvAGWyTuz8jqNC_1hG2ZUe1JmckldDRS9fohQBeVX5zqW7sJOHWrg6GUtUTuQ',
      }).then((fcmToken) => {
        //We can send token to server
        saveState('fcmToken', fcmToken);
      });
    }
  };

  useEffect(() => {
    requestPermission();
  }, []);

  if (messaging)
    onMessage(messaging, (payload) => {
      openNotification('bottomRight', payload);
      dispatch(onReloadNotification());
    });

  return <div></div>;
};

export default Config;
