import { AppState } from '@auth0/auth0-react';
import { usePreRenderActions } from '@crema/utility/PreRenderProvider';
import AppText from 'components/atoms/AppText';
import { AppModalProps } from 'components/molecules/AppModalV3';
import { useCallback, useEffect, useState } from 'react';
import { useIntl } from 'react-intl';
import { useDispatch, useSelector } from 'react-redux';
import { onSetEnterpriseMemberDrawerInfo } from 'redux/actions/EnterpriseMembers';
import {
  onDeleteOneNotification,
  onReadOneNotification,
  onReloadNotification,
  onSearchNotificationByGroup,
} from 'redux/actions/Notification';

const useTabsContent = (
  activeKey: string,
  code: string,
  setOpen: (open: boolean) => void,
  handleChangeModalProps: (props: AppModalProps) => void,
) => {
  const dispatch = useDispatch();
  const { messages } = useIntl();
  const { currentUser } = useSelector<AppState, AppState['auth']>(
    ({ auth }) => auth,
  );
  const [loading, setLoading] = useState(false);
  const { getCurrentUserFromNotification } = usePreRenderActions();

  const [listDataSource, setListDataSource] = useState([]);
  const fetchNotificationsByGroup = useCallback(
    async (loadmore?: boolean) => {
      setLoading(true);
      const reqParams = {
        page: 1,
        pageSize: 100,
        group: code || '0',
      };
      const res: any = await dispatch(onSearchNotificationByGroup(reqParams));
      if (res) {
        const elements = res?.elements || [];
        const items = elements?.map((item: any) => ({
          ...item,
        }));
        setListDataSource(items);
      }
      setLoading(false);
    },
    [dispatch, code],
  );

  useEffect(() => {
    if (activeKey == code) {
      fetchNotificationsByGroup();
    }
  }, [activeKey]);

  const handleClickNotification = useCallback(
    async (e, item: any) => {
      e.stopPropagation();
      const code = item?.code;
      const id = item?.id;
      const mobileUrl = item?.data?.mobileUrl;
      dispatch(onReadOneNotification(id));
      const newDataSource = listDataSource.map((item: any) => {
        if (item?.code === code) {
          return {
            ...item,
            isRead: true,
          };
        }
        return item;
      });
      setListDataSource(newDataSource);
      if (!item?.isRead) {
        dispatch(onReloadNotification());
      }

      if (mobileUrl == '/enterprise_member') {
        setOpen(false);
        // Nếu mobileUrl == '/enterprise_member', tức thông báo thuộc chức năng thành viên doanh nghiệp,
        // sẽ mở drawer thành viên doanh nghiệp lên
        dispatch(onSetEnterpriseMemberDrawerInfo(item?.data));
        return;
      }
      if (item?.data?.webUrl) {
        const webUrl = item?.data?.webUrl;
        const shopCode = item?.data?.shopCode;
        const departmentCode = item?.data?.departmentCode;
        const currentShopCode = currentUser?.currentLoginShop?.code;
        const currentDepartment =
          currentUser?.currentLoginWorkSpaces?.department?.code;
        if (
          shopCode === currentShopCode &&
          departmentCode == currentDepartment
        ) {
          // Chủ động chuyển luôn đến webUrl khi đúng phòng ban và vai trò
          window.location.replace(webUrl);
          return;
        }
        const shopName = item?.data?.shopName;
        const positionName = item?.data?.positionName;
        const departmentName = item?.data?.departmentName;
        handleChangeModalProps({
          open: true,
          title: messages['common.notifications'] as string,
          children: (
            <AppText>{`Bạn có muốn chuyển sang tài khoản ${positionName} - ${departmentName} - ${shopName} để xem nội dung chi tiết không?`}</AppText>
          ),
          okText: messages['common.agree'] as string,
          cancelText: messages['common.cancel'] as string,
          onOk: () => {
            const data = {
              shopCode: item?.data?.shopCode,
              departmentCode: item?.data?.departmentCode,
              url: item?.data?.webUrl,
            };
            getCurrentUserFromNotification(data);
          },
          onCancel: () => {
            handleChangeModalProps({ open: false });
          },
          onClosable: () => {
            handleChangeModalProps({ open: false });
          },
        });
        setOpen(false);
      }
      // window.open(`${item?.data?.webUrl}`, '_blank', 'noopener,noreferrer');
    },
    [dispatch, listDataSource],
  );

  const handleDeleteNotification = useCallback(
    async (e, item: any) => {
      e.stopPropagation();
      const code = item?.code;
      const id = item?.id;
      const res: any = await dispatch(onDeleteOneNotification(id));
      if (!item?.isRead) {
        dispatch(onReloadNotification());
      }
      if (res) {
        const newDataSource = listDataSource.filter(
          (item: any) => item?.code !== code,
        );
        setListDataSource(newDataSource);
      }
    },
    [dispatch, listDataSource],
  );

  return {
    loading,
    listDataSource,
    fetchNotificationsByGroup,
    handleClickNotification,
    handleDeleteNotification,
  };
};
export default useTabsContent;
