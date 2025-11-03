import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { onGetNotificationGroups } from 'redux/actions/Notification';

const useNotifyDetail = (
  isOpen: boolean,
  setIsOpen: (open: boolean) => void,
) => {
  const dispatch = useDispatch();
  const handleSubmit = () => {
    setIsOpen(false);
  };

  const fetchGroupNotification = async () => {
    const res: any = await dispatch(onGetNotificationGroups());
    const items = [];
  };

  useEffect(() => {
    fetchGroupNotification();
  }, []);

  return {
    handleSubmit,
  };
};

export default useNotifyDetail;
