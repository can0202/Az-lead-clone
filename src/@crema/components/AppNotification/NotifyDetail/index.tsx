import { Row, Tabs, Card } from 'antd';
import React from 'react';
import IntlMessages from '@crema/utility/IntlMessages';
import AppModal from 'components/molecules/AppModal';
import styles from './style.module.scss';

type PropsTypes = {
  open: boolean;
  setOpen: (open: boolean) => void;
};
const NotifyDetail = (props: PropsTypes) => {
  const { open, setOpen } = props;
  return (
    <AppModal
      title={<IntlMessages id="common.notifications" />}
      openModal={open}
      setOpenModal={setOpen}
      handleSubmit={null}
      closeText={<IntlMessages id="common.close" />}
      width={1200}
      styles={{
        body: {
          padding: '0px',
          margin: '0px',
        },
      }}
    >
      <Tabs
        tabPosition={'left'}
        style={{ minHeight: 627 }}
        centered
        className={styles.custom_tabs}
      />
    </AppModal>
  );
};

export default NotifyDetail;
