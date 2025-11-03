import { AppState } from '@auth0/auth0-react';
import IntlMessages from '@crema/utility/IntlMessages';
import { AppModalProps } from 'components/molecules/AppModalV3';
import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import TabChildren from './TabChildren';

const useAppNotificationDetail = (
  open: boolean,
  setOpen: (open: boolean) => void,
) => {
  const { groups } = useSelector<AppState, AppState['notification']>(
    ({ notification }) => notification,
  );
  const [activeKey, setActiveKey] = useState<string>('');
  // const [tabItems, setTabItems] = useState<Array<any>>([]);
  const [modalProps, setModalProps] = useState<AppModalProps>({
    title: <IntlMessages id="common.notifications" />,
    okText: <IntlMessages id="common.close" />,
    width: 1000,
  });
  const handleSubmit = () => {
    setOpen(false);
  };

  const handleClose = () => {
    setOpen(false);
  };

  // useEffect(() => {
  //   if (open) {
  //     setTabItems(items);
  //   }
  // }, [open, groups]);

  const tabItems = groups?.map((item) => ({
    key: item?.group?.code,
    label: item?.group?.name + ' (' + item?.totalUnread + ')',
    children: <TabChildren code={item?.group?.code} activeKey={activeKey} />,
  }));

  const handleChangeTab = (key: string) => {
    setActiveKey(key[0]);
  };
  return { modalProps, handleSubmit, handleClose, tabItems, handleChangeTab };
};

export default useAppNotificationDetail;
