import { memo } from 'react';
import AppTabs from 'components/atoms/AppTabs';
import TabsContent from '../TabsContent';
import useTabsNotify from './useFunc';
import styles from './index.module.scss';
import { AppModalProps } from 'components/molecules/AppModalV3';
type Props = {
  groupNotification: Array<any>;
  setOpen: (open: boolean) => void;
  handleChangeModalProps: (props: AppModalProps) => void;
  setIsReloadPage: (isReloadPage: boolean) => void;
};
const TabsNotify = (props: Props) => {
  const {
    groupNotification,
    setOpen,
    handleChangeModalProps,
    setIsReloadPage,
  } = props;
  const { activeKey, setActiveKey } = useTabsNotify();
  const tabItems = [];
  groupNotification?.map((item: any) => {
    const code = item?.group?.code;
    const label = item?.group?.name;
    tabItems?.push({
      key: code,
      label: (
        <label className={styles.notify_tab_label}>
          {label}
          <span>{item?.totalUnread}</span>
        </label>
      ),
      children: (
        <TabsContent
          code={item?.group?.code}
          activeKey={activeKey}
          setOpen={setOpen}
          handleChangeModalProps={handleChangeModalProps}
          setIsReloadPage={setIsReloadPage}
        />
      ),
    });
  });
  return (
    <AppTabs
      className={styles.notify_tab}
      items={tabItems}
      onChange={(e) => {
        setActiveKey(e);
      }}
    />
  );
};

export default memo(TabsNotify);
