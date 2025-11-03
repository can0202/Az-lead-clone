import AppList from 'components/molecules/AppList';
import useTabsContent from './useTabsContent';
import { Col, Image, List, Row, Tooltip } from 'antd';
import AppButton from 'components/atoms/AppButton';
import AppControlAction from 'components/atoms/AppControlAction';
import IntlMessages from '@crema/utility/IntlMessages';
import styles from './index.module.scss';
import AppText from 'components/atoms/AppText';
import InfiniteScroll from 'react-infinite-scroll-component';
import IconUser from 'assets/notification/User Heart.svg';
import IconUserDisable from 'assets/notification/User Heart Disable.svg';
import { AppModalProps } from 'components/molecules/AppModalV3';
import { onReloadNotification } from 'redux/actions/Notification';
import { useDispatch } from 'react-redux';
import AppNotFound from 'components/molecules/AppNotFound';
import AppNotFoundNotification from 'components/molecules/AppNotFoundNotification';

type PropsTypes = {
  code: string;
  activeKey: string;
  setOpen: (open: boolean) => void;
  handleChangeModalProps: (props: AppModalProps) => void;
  setIsReloadPage: (isReloadPage: boolean) => void;
};
const TabsContent = (props: PropsTypes) => {
  const { code, activeKey, setOpen, handleChangeModalProps, setIsReloadPage } =
    props;
  const {
    loading,
    listDataSource,
    handleClickNotification,
    handleDeleteNotification,
  } = useTabsContent(activeKey, code, setOpen, handleChangeModalProps);
  const dispatch = useDispatch();
  return (
    <>
      <AppList
        loading={loading}
        className={styles.notify_list}
        dataSource={listDataSource}
        renderItem={(item) => {
          return (
            <List.Item
              className={
                item?.isRead
                  ? styles.notify_item_read
                  : styles.notify_item_unread
              }
              extra={
                <Tooltip title={<IntlMessages id="common.delete" />}>
                  <AppButton
                    type="link"
                    onClick={(e) => {
                      handleDeleteNotification(e, item);
                      setIsReloadPage(true);
                    }}
                    icon={<AppControlAction variant="delete" />}
                  />
                </Tooltip>
              }
              onClick={(e) => handleClickNotification(e, item)}
            >
              <List.Item.Meta
                description={
                  <Row gutter={[8, 0]} wrap={false} className="notify_item">
                    <Col>
                      <Image
                        width={44}
                        height={44}
                        src={item?.group?.iconUrl}
                        alt=""
                        preview={false}
                      />
                    </Col>
                    <Col style={{ width: '90%' }}>
                      <p
                        className="content"
                        dangerouslySetInnerHTML={{ __html: item?.contentHtml }}
                      ></p>
                      <ul>
                        <li>{item?.group?.name}</li>
                        <li>{item?.notificationDate}</li>
                      </ul>
                    </Col>
                  </Row>
                }
              ></List.Item.Meta>
            </List.Item>
          );
        }}
        locale={{
          emptyText: <AppNotFoundNotification />,
        }}
      ></AppList>
    </>
  );
};

export default TabsContent;
