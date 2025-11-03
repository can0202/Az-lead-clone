import { AppState } from '@auth0/auth0-react';
import { AppModalProps } from 'components/molecules/AppModalV3';
import { useCallback, useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  onGetNotificationGroups,
  onResetReloadNotification,
} from 'redux/actions/Notification';

const useAppNotification = () => {
  const dispatch = useDispatch();
  const { isReload } = useSelector<AppState, AppState['notification']>(
    ({ notification }) => notification,
  );

  const [modalProps, setModalProps] = useState<AppModalProps>();
  const [dot, setDot] = useState<boolean>(false);
  const [open, setOpen] = useState<any>(false);
  const [groupNotification, setGroupNotification] = useState<any>([]);
  const [totalUnread, setTotalUnread] = useState<any>(0);
  const [isReloadPage, setIsReloadPage] = useState<boolean>(true);
  const fetchGroupNotification = useCallback(async () => {
    const res: any = await dispatch(onGetNotificationGroups());
    const allItem = res?.find((item) => item?.group?.code === '0');
    const totalUnread = allItem?.totalUnread ?? 0;
    setTotalUnread(totalUnread);
    setDot(totalUnread > 0);
    setGroupNotification(res || []);
    setIsReloadPage(false);
    dispatch(onResetReloadNotification());
  }, [dispatch]);

  useEffect(() => {
    // if (open || isReload) {
    //   fetchGroupNotification();
    // }
    fetchGroupNotification();
  }, [isReloadPage]);

  const handleChangeModalProps = (props: AppModalProps) => {
    setModalProps((prev) => ({ ...prev, ...props }));
  };
  return {
    modalProps,
    dot,
    open,
    setOpen,
    groupNotification,
    handleChangeModalProps,
    totalUnread,
    setIsReloadPage,
  };
};
export default useAppNotification;
