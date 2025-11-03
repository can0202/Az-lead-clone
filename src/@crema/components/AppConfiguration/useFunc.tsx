import { useCallback, useEffect, useRef, useState } from 'react';
import Ui from 'assets/configuration/Pallete.svg';
import Bell from 'assets/configuration/Bell.svg';
import Users from 'assets/configuration/Users.svg';
import Account from './Account';
import building from 'assets/configuration/Buildings.svg';
import UserInfo from 'assets/configuration/UserInfo.svg';
import LockPassword from 'assets/configuration/LockPassword.svg';
import { AppConfigType } from './types';
import Notifications from './Notifications';
import TabLabel from './TabLabel';
import { onUpdateDefaultAccount } from 'redux/actions/Shops';
import { useDispatch, useSelector } from 'react-redux';
import { onUpdateNotificationSetting } from 'redux/actions/General';
import { Form } from 'antd';
import DiplaySettings from './DisplaySettings';
import {
  onCreateColor,
  onUpdateCurrentColor,
} from 'redux/actions/ConfigSettings';
import AccoutInfomation from './AccountInfomation';
import {
  onChangePassword,
  onGetCurrentUser,
  onLogout,
  onUpdateUserAndWorkspace,
} from 'redux/actions/Auth';
import { AppModalProps } from 'components/molecules/AppModalV3';
import IntlMessages from '@crema/utility/IntlMessages';
import { useIntl } from 'react-intl';
import ChangePasswordConfig from './ChangePassword';
import { SHOW_MESSAGE } from 'types/actions/Common.action';
import { loadState } from 'utils/LocalStore';
import { onDeleteDevice } from 'redux/actions/Notification';
import { AppState } from 'redux/store';
import { useRouter } from 'next/navigation';
import WorkspaceMember from './WorkspaceMember';
export type TabItem = {
  key: string;
  label: React.ReactNode;
  children: React.ReactNode;
  disabled?: boolean;
};

const defaultSubmitData = {
  display: {
    code: '',
    color: '',
  },
  account: {
    employeeDepartmentKey: '',
    isAutoLogin: false,
  },
};

const useConfiguration = () => {
  const { messages } = useIntl();
  const dispatch = useDispatch();
  const [form] = Form.useForm();
  const router = useRouter();
  const tabRef = useRef<any>(null);
  const [modalProps, setModalProps] = useState<AppModalProps>({
    title: <IntlMessages id="common.generalConfig" />,
    okText: <IntlMessages id="common.save" />,
    cancelText: <IntlMessages id="common.cancel" />,
  });
  const [modalPropsWarning, setModalPropsWarning] = useState<AppModalProps>({
    open: false,
    title: messages['common.notifications'] as string,
    onOk: () => {
      setModalPropsWarning((prev) => ({ ...prev, open: false }));
    },
    onCancel: () => {
      setModalPropsWarning((prev) => ({ ...prev, open: false }));
    },
    onClosable: () => {
      setModalPropsWarning((prev) => ({ ...prev, open: false }));
    },
    okText: messages['common.agree'] as string,
    cancelText: messages['common.cancel'] as string,
    children: 'Thông tin chưa được lưu lại. Bạn có chắc chắn muốn thoát?',
  });

  const { refreshToken, currentUser } = useSelector<AppState, AppState['auth']>(
    ({ auth }) => auth,
  );

  const [user, setUser] = useState<any>();
  const [submitData, setSubmitData] = useState<any>(defaultSubmitData);
  const [submitDataDefault, setSubmitDataDefault] =
    useState<any>(defaultSubmitData);
  const { enterpriseMemberDrawerInfo } = useSelector<
    AppState,
    AppState['enterpriseMember']
  >(({ enterpriseMember }) => enterpriseMember);

  const [informationDefault, setInformationDefault] = useState<any>();

  const [activeKey, setActiveKey] = useState<AppConfigType>(
    AppConfigType.ACCOUNT_INFOMATION,
  );

  const handleChangeSubmitData = useCallback(
    (key: AppConfigType, data: any) => {
      setSubmitData((pre) => ({ ...pre, [key]: data }));
    },
    [],
  );

  const handleCloseModal = () => {
    handleChangeModalProps({ open: false });
  };

  const handleLogout = async () => {
    const fcmToken = loadState('fcmToken');
    const reqParams = {
      deviceToken: fcmToken,
      platform: 'web',
    };
    await onDeleteDevice(reqParams);
    await dispatch(onLogout(refreshToken));
    router.push('/');
  };

  const handleSubmitModal = async () => {
    switch (activeKey) {
      case AppConfigType.NOTIFICATIONS: {
        const reqParams = form.getFieldsValue();
        await dispatch(onUpdateNotificationSetting(reqParams));
        setInformationDefault(reqParams);
        break;
      }
      case AppConfigType.DISPLAY:
        const color = submitData?.display?.color;
        const code = submitData?.display?.code;
        if (color) await dispatch(onCreateColor(color));
        if (code) await dispatch(onUpdateCurrentColor(code));
        setSubmitDataDefault({
          ...submitDataDefault,
          display: submitData.display,
        });
        break;
      case AppConfigType.ACCOUNT: {
        const reqParams = {
          ...submitData.account,
        };
        await dispatch(onUpdateDefaultAccount(reqParams));
        setSubmitDataDefault({
          ...submitDataDefault,
          account: submitData.account,
        });
        break;
      }
      case AppConfigType.ACCOUNT_INFOMATION: {
        const reqParams = form.getFieldsValue();
        setInformationDefault(reqParams);
        const payload: {
          user: {
            name: string | null;
            phone: string | null;
          };
          shop?: {
            name: string | null;
            phone: string | null;
            email: string | null;
          };
        } = {
          user: {
            name: reqParams?.nameUser || null,
            phone: reqParams?.phoneUser || null,
          },
        };

        if (reqParams?.nameWorkspace) {
          payload.shop = {
            name: reqParams.nameWorkspace || null,
            phone: reqParams.phoneWorkspace || null,
            email: reqParams.emailWorkspace || null,
          };
        }

        const resUpd: any = await dispatch(onUpdateUserAndWorkspace(payload));
        if (resUpd) {
          const res: any = await dispatch(onGetCurrentUser());
          setUser(res);
        }
        break;
      }
      case AppConfigType.CHANGE_PASSWORD: {
        const reqParams = form.getFieldsValue();
        if (
          !reqParams.oldPassword ||
          !reqParams.password ||
          !reqParams.confirm
        ) {
          return dispatch({
            type: SHOW_MESSAGE,
            payload: {
              type: 'error',
              message: 'Thông báo',
              description: 'Trường bắt buộc không được bỏ trống.',
            },
          });
        }
        if (reqParams.password !== reqParams.confirm) {
          return dispatch({
            type: SHOW_MESSAGE,
            payload: {
              type: 'error',
              message: 'Thông báo',
              description: 'Mật khẩu nhập không khớp với mật khẩu mới',
            },
          });
        }
        const payload = {
          oldPassword: reqParams.oldPassword,
          newPassword: reqParams.password,
          repeatNewPassword: reqParams.confirm,

          // ...(currentUser?.isPasswordInitialized && { repeatNewPassword: reqParams.confirm }),
        };
        const res: any = await dispatch(onChangePassword(payload));
        if (res?.code === 200) {
          const toastProps = {
            type: 'success',
            message: 'Thông báo',
            description: res?.message,
          };
          dispatch({ type: SHOW_MESSAGE, payload: toastProps });
          handleLogout();
        } else {
          const toastProps = {
            type: 'error',
            message: 'Thông báo',
            description: res?.message,
          };
          dispatch({ type: SHOW_MESSAGE, payload: toastProps });
        }
        setInformationDefault(reqParams);
        break;
      }
      default:
        break;
    }
  };

  const handleChangeModalProps = (values: AppModalProps) => {
    setModalProps((pre) => ({ ...pre, ...values, disabled: false }));
  };

  const itemsMenu: TabItem[] = [
    {
      key: 'label-1',
      label: 'Tài khoản của tôi',
      children: null,
      disabled: true,
    },
    {
      key: AppConfigType.ACCOUNT_INFOMATION,
      label: <TabLabel image={UserInfo} labelId="common.accountInformation" />,
      children: (
        <div id="account_infomation">
          <AccoutInfomation
            setUser={setUser}
            user={user}
            form={form}
            activeKey={activeKey}
            setInformationDefault={setInformationDefault}
            handleChangeParentModalProps={handleChangeModalProps}
          />
        </div>
      ),
    },
    // Chính chủ mới hiễn thị
    // Theo NV ở Prohouzing ẩn đi
    // ...(currentUser?.isOwnerShop
    //   ? [
    //       {
    //         key: AppConfigType.WORKSPACE_MEMBER,
    //         label: (
    //           <TabLabel image={building} labelId="common.workspaceMember" />
    //         ),
    //         children: (
    //           <div id="workspace_member">
    //             <WorkspaceMember form={form} activeKey={activeKey} />
    //           </div>
    //         ),
    //       },
    //     ]
    //   : []),
    {
      key: AppConfigType.CHANGE_PASSWORD,
      label: <TabLabel image={LockPassword} labelId="common.changePassword" />,
      children: (
        <div id="change_password">
          <ChangePasswordConfig form={form} activeKey={activeKey} />
        </div>
      ),
    },
    {
      key: 'label-2',
      label: 'Cấu hình',
      children: null,
      disabled: true,
    },
    {
      key: AppConfigType.DISPLAY,
      label: <TabLabel image={Ui} labelId="common.display" />,
      children: (
        <div id="display">
          <DiplaySettings
            activeKey={activeKey}
            setSubmitDataDefault={setSubmitDataDefault}
            handleChangeSubmitData={handleChangeSubmitData}
          />
        </div>
      ),
    },
    {
      key: AppConfigType.NOTIFICATIONS,
      label: <TabLabel image={Bell} labelId="common.notifications" />,
      children: (
        <div id="notifications">
          <Notifications
            form={form}
            activeKey={activeKey}
            setInformationDefault={setInformationDefault}
            setActiveKey={setActiveKey}
          />
        </div>
      ),
    },
    {
      key: AppConfigType.ACCOUNT,
      label: <TabLabel image={Users} labelId="common.account" />,
      children: (
        <div id="account">
          <Account
            activeKey={activeKey}
            setSubmitDataDefault={setSubmitDataDefault}
            handleChangeSubmitData={handleChangeSubmitData}
          />
        </div>
      ),
    },
  ];

  const handlePreChangeKey = (key: AppConfigType) => {
    let isDirty = false;
    const formData = form.getFieldsValue();
    switch (activeKey) {
      case AppConfigType.ACCOUNT_INFOMATION:
        isDirty = Object.keys(formData).some(
          (id) => formData?.[id] !== informationDefault?.[id],
        );
        break;
      case AppConfigType.CHANGE_PASSWORD:
        const changePassword = {
          oldPassword: formData?.oldPassword,
          password: formData?.password,
          confirm: formData?.confirm,
        };
        isDirty = Object.keys(changePassword).some(
          (id) => changePassword?.[id] !== informationDefault?.[id],
        );
        break;
      case AppConfigType.NOTIFICATIONS:
        const notificationsData = {
          notiIsEnable: formData?.notiIsEnable,
          notiReminderStart: formData?.notiReminderStart,
          notiReminderEnd: formData?.notiReminderEnd,
          emailIsEnable: formData?.emailIsEnable,
          emailReminderStart: formData?.emailReminderStart,
          emailReminderEnd: formData?.emailReminderEnd,
        };
        isDirty = Object.keys(notificationsData).some(
          (id) => notificationsData?.[id] !== informationDefault?.[id],
        );
        break;
      case AppConfigType.ACCOUNT:
        isDirty = Object.keys(submitDataDefault?.account).some(
          (id) => submitDataDefault.account?.[id] !== submitData.account?.[id],
        );
        break;
      case AppConfigType.DISPLAY:
        isDirty = Object.keys(submitDataDefault?.display).some(
          (id) => submitDataDefault.display?.[id] !== submitData.display?.[id],
        );
        break;
      default:
        break;
    }

    if (isDirty) {
      setModalPropsWarning({
        ...modalPropsWarning,
        open: true,
        onOk: () => {
          setModalPropsWarning((prev) => {
            form.resetFields();
            setActiveKey(key);
            return { ...prev, open: false };
          });
        },
      });
    } else {
      form.resetFields();
      setActiveKey(key);
    }
  };

  useEffect(() => {
    if (enterpriseMemberDrawerInfo) {
      setActiveKey(AppConfigType.WORKSPACE_MEMBER);
    }
  }, [enterpriseMemberDrawerInfo]);

  useEffect(() => {
    if (activeKey) {
      requestAnimationFrame(() => {
        const tabActive = document.getElementById(activeKey);
        if (tabActive) {
          tabActive.scrollIntoView({
            behavior: 'smooth',
            block: 'start',
            inline: 'center',
          });
        }
      });
    }
  }, [activeKey]);

  return {
    form,
    modalProps,
    modalPropsWarning,
    activeKey,
    setActiveKey,
    itemsMenu,
    informationDefault,
    handleCloseModal,
    handleSubmitModal,
    handleChangeModalProps,
    handlePreChangeKey,
    tabRef,
  };
};

export default useConfiguration;
