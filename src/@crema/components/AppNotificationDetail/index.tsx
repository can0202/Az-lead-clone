import AppModalV3 from 'components/molecules/AppModalV3';
import useAppNotificationDetail from './useAppNotificationDetail';
import { Tabs } from 'antd';
import AppTabs from 'components/atoms/AppTabs';

type PropsTypes = {
  open: boolean;
  setOpen: (open: boolean) => void;
};
const AppNotificationDetail = (props: PropsTypes) => {
  const { open, setOpen } = props;
  const { modalProps, handleSubmit, handleClose, tabItems, handleChangeTab } =
    useAppNotificationDetail(open, setOpen);
  return (
    <AppModalV3
      open={open}
      onClosable={handleSubmit}
      onOk={handleSubmit}
      onCancel={handleClose}
      {...modalProps}
    >
      <AppTabs
        items={tabItems}
        tabPosition={'left'}
        centered
        style={{ minHeight: 300 }}
        onChange={handleChangeTab}
      />
    </AppModalV3>
  );
};

export default AppNotificationDetail;
