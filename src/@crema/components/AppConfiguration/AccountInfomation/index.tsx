import { FormInstance, Tabs, TabsProps } from 'antd';
import { AppConfigType } from '../types';
import { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import {
  onGetCurrentUser,
  onResendVerifyOTP,
  onVerifyOTP,
} from 'redux/actions/Auth';
import { useIntl } from 'react-intl';
import AppParagraph from 'components/atoms/AppPharagraph';
import AppModalV3, { AppModalProps } from 'components/molecules/AppModalV3';
import { SHOW_MESSAGE } from 'types/actions/Common.action';
import AppLoader from '@crema/components/AppLoader';
import {
  onDeleteAvatarUser,
  onUpdateAvatarUser,
} from 'redux/actions/Employees';
import { debounce } from 'lodash';
import { checkValidateForm } from 'utils/FormUtils';
import Personal from './Personal';
import Workspace from './Workspace';
import ConfirmOTP from '../ConfirmOTP';
import useCountDown from 'hook/useCountDown';
import AppModal from 'components/molecules/AppModal';
import Employees from './Employees';
import { onUpdateAvatarShop } from 'redux/actions/Shops';
type AccoutInfomationProps = {
  form: FormInstance;
  activeKey: AppConfigType;
  setInformationDefault: (value: any) => void;
  handleChangeParentModalProps: (values: AppModalProps) => void;
  user: any;
  setUser: (user: any) => void;
};
const AccoutInfomation = (props: AccoutInfomationProps) => {
  const dispatch = useDispatch();
  const { messages } = useIntl();
  const {
    form,
    activeKey,
    handleChangeParentModalProps,
    setInformationDefault,
    setUser,
    user,
  } = props;
  const { seconds, isCounting, startCountDown } = useCountDown(60);
  const [disabled, setDisabled] = useState(true);
  const [modalProps, setModalProps] = useState<AppModalProps>({
    onOk: () => {
      setModalProps((prev) => ({ ...prev, open: false }));
    },
    onCancel: () => {
      setModalProps((prev) => ({ ...prev, open: false }));
    },
    onClosable: () => {
      setModalProps((prev) => ({ ...prev, open: false }));
    },
    width: '480px',
  });
  const [openOTP, setOpenOTP] = useState(false);
  const [loading, setLoading] = useState(false);
  const [avatarUser, setAvatarUser] = useState<any>();
  const [avatarWorkspace, setAvatarWorkspace] = useState<any>();
  const [otpCode, setOtpCode] = useState('');
  const [activeTab, setActiveTab] =
    useState<TabsProps['activeKey']>('personal');
  const [valueType, setValueType] = useState<any>('phone');

  const fetchCurrentAccount = async (loading = true) => {
    if (loading) setLoading(true);
    const res: any = await dispatch(onGetCurrentUser());

    setUser(res);
    const values = {
      //Cá nhân
      loginUser: res?.currentLoginUser?.userName
        ? res?.currentLoginUser?.userName
        : '',
      nameUser: res?.currentLoginUser?.name
        ? res?.currentLoginUser?.name
        : res?.currentLoginUser?.email,
      phoneUser: res?.currentLoginUser?.phone
        ? res?.currentLoginUser?.phone
        : '',
      emailUser: res?.currentLoginUser?.email
        ? res?.currentLoginUser?.email
        : '',

      // Workspace
      nameWorkspace: res?.currentLoginShop?.name
        ? res?.currentLoginShop?.name
        : res?.currentLoginShop?.email,
      phoneWorkspace: res?.currentLoginShop?.phone
        ? res?.currentLoginShop?.phone
        : '',
      emailWorkspace: res?.currentLoginShop?.email
        ? res?.currentLoginShop?.email
        : '',

      // Employees
      nameEmployee: res?.name ? res?.name : res?.email,
      phoneEmployee: res?.phone ? res?.phone : '',
      emailEmployee: res?.email ? res?.email : '',
      province: res?.province?.name ? res?.province?.name : undefined,
      district: res?.district?.name ? res?.district?.name : undefined,
      wards: res?.wards?.name ? res?.wards?.name : undefined,
      street: res?.street ? res?.street : '',
    };
    setInformationDefault(values);
    form.setFieldsValue(values);
    setAvatarUser(res?.currentLoginUser?.avatar);
    setAvatarWorkspace(res?.currentLoginShop?.avatar);
    setLoading(false);
  };

  useEffect(() => {
    if (activeKey !== AppConfigType.ACCOUNT_INFOMATION) {
      return;
    }
    fetchCurrentAccount();
  }, [activeKey]);

  const handleUnlinkSocial = (type: string) => {
    setModalProps({
      open: true,
      title: messages['common.notifications'] as string,
      children: (
        <AppParagraph>{`Bạn có chắc muốn gỡ liên kết đến tài khoản ${type}?`}</AppParagraph>
      ),
      okText: messages['common.agree'] as string,
      cancelText: messages['common.cancel'] as string,
      onOk: () => {
        const toastProps = {
          type: 'success',
          message: 'Thông báo',
          description: 'Hủy liên kết thành công!',
        };
        dispatch({ type: SHOW_MESSAGE, payload: toastProps });
        handleChangeModalProps({ open: false });
      },
      onCancel: () => {
        handleChangeModalProps({ open: false });
      },
      onClosable: () => {
        handleChangeModalProps({ open: false });
      },
    });
  };

  const handleChangeModalProps = (values: AppModalProps) => {
    setModalProps((pre) => ({ ...pre, ...values }));
  };

  const beforeUpload = (file: File) => {
    // const isAllowedType = allowedFileTypes?.includes(file.type);
    // if (!isAllowedType) {
    //   return Upload.LIST_IGNORE;
    // }
    // const isAllowedSize = file.size <= maxFileSize;
    // if (!isAllowedSize) {
    //   return Upload.LIST_IGNORE;
    // }
    // return true; // Cho phép upload
  };

  const handleUpdateAvatarUser = async (item: any) => {
    if (item) {
      const res: any = await dispatch(onUpdateAvatarUser(item));
      if (res) {
        const { id, url } = res;
        setAvatarUser(url);
        await dispatch(onGetCurrentUser());
      }
    }
  };

  const handleUpdateAvatarWorkspace = async (item: any) => {
    if (item) {
      const res: any = await dispatch(onUpdateAvatarShop(item));
      if (res) {
        const { id, url } = res;
        setAvatarWorkspace(url);
        await dispatch(onGetCurrentUser());
      }
    }
  };

  const handleDeleteAvatar = async () => {
    const res: any = await dispatch(onDeleteAvatarUser());
    if (res) {
      const { id, url } = res;
      activeTab === 'personal' ? setAvatarUser(url) : setAvatarWorkspace(url);
      await dispatch(onGetCurrentUser());
    }
  };

  const handleFieldsChange = debounce(() => {
    const isValid = checkValidateForm(form, [
      'email',
      'province',
      'district',
      'wards',
      'street',
    ]);
    handleChangeParentModalProps({ disabled: !isValid });
  }, 200);

  const handleResendOTP = async (value: any) => {
    form.setFieldsValue({ otpCode: null });
    setDisabled(true);
    setValueType(value);
    let phone: any, email: any;
    switch (activeTab) {
      case 'personal':
        phone = user?.currentLoginUser?.phone;
        email = user?.currentLoginUser?.email;
        break;
      case 'employees':
        phone = user?.phone;
        email = user?.email;
        break;
      case 'workspace':
        phone = user?.currentLoginShop?.phone;
        email = user?.currentLoginShop?.email;
        break;
      default:
        phone = null;
        email = null;
    }
    if (!phone) {
      const toastProps = {
        type: 'error',
        message: 'Thông báo',
        description: 'Không tìm thấy số điện thoại để xác thực!',
      };
      dispatch({ type: SHOW_MESSAGE, payload: toastProps });
      return;
    }

    const payload =
      value === 'email'
        ? { object: email, type: 2 }
        : { object: phone, type: 1 };
    const res: any = await dispatch(onResendVerifyOTP(payload));
    if (res) {
      startCountDown();
      setOpenOTP(true); // open modal OTP
    }
  };

  const handleVerifyEmail = async (
    workspaceType: 'user' | 'employee' | 'shop',
  ) => {
    let email: any;
    switch (workspaceType) {
      case 'user':
        email = user?.currentLoginUser?.email;
        break;
      case 'employee':
        email = user?.email;
        break;
      case 'shop':
        email = user?.currentLoginShop?.email;
        break;
      default:
        email = null; // Nếu không xác định được loại workspace
    }
    if (!email) {
      const toastProps = {
        type: 'error',
        message: 'Thông báo',
        description: 'Không tìm thấy email để xác thực!',
      };
      dispatch({ type: SHOW_MESSAGE, payload: toastProps });
      return;
    }
    const payload = {
      object: email,
      type: 2,
    };
    const res: any = await dispatch(onVerifyOTP(payload));
    if (res) {
      const res: any = await dispatch(onGetCurrentUser());
      setUser(res);
      const toastProps = {
        type: 'success',
        message: 'Thông báo',
        description: res?.message,
      };
      dispatch({ type: SHOW_MESSAGE, payload: toastProps });
    } else {
      const toastProps = {
        type: 'error',
        message: 'Thông báo',
        description: res?.message,
      };
      dispatch({ type: SHOW_MESSAGE, payload: toastProps });
    }
  };

  const handleOpenOTP = async (type: any) => {
    handleResendOTP(type);
  };

  const handleSubmitOTP = async () => {
    let phone: any, email: any;
    switch (activeTab) {
      case 'personal':
        phone = user?.currentLoginUser?.phone;
        email = user?.currentLoginUser?.email;
        break;
      case 'employees':
        phone = user?.phone;
        email = user?.email;
        break;
      case 'workspace':
        phone = user?.currentLoginShop?.phone;
        email = user?.currentLoginShop?.email;
        break;
      default:
        phone = null; // Nếu không xác định được loại workspace
        email = null;
    }
    if (!phone) {
      const toastProps = {
        type: 'error',
        message: 'Thông báo',
        description: 'Không tìm thấy số điện thoại để xác thực!',
      };
      dispatch({ type: SHOW_MESSAGE, payload: toastProps });
      return;
    }
    const payload = {
      otpValue: otpCode,
      object: valueType === 'email' ? email : phone,
      type: valueType === 'email' ? 2 : 1,
    };
    const res: any = await dispatch(onVerifyOTP(payload));
    if (res) {
      setOpenOTP(false);
      const res: any = await dispatch(onGetCurrentUser());
      setUser(res);
    } else {
      const toastProps = {
        type: 'error',
        message: 'Thông báo',
        description: 'OTP không hợp lệ. Vui lòng kiểm tra lại.',
      };
      dispatch({ type: SHOW_MESSAGE, payload: toastProps });
    }
  };

  const onChange = (key: string) => {
    setActiveTab(key);
  };

  const isOwnerShop = user?.isOwnerShop ?? false; // Mặc định là false nếu undefined
  const items: TabsProps['items'] = [
    {
      key: 'personal',
      label: messages['common.personal'] as string,
      children: (
        <Personal
          form={form}
          avatar={avatarUser}
          handleUpdateAvatarUser={handleUpdateAvatarUser}
          handleDeleteAvatar={handleDeleteAvatar}
          beforeUpload={beforeUpload}
          handleFieldsChange={handleFieldsChange}
          user={user}
          handleOpenOTP={handleOpenOTP}
        />
      ),
    },
    {
      key: isOwnerShop ? 'workspace' : 'employees',
      label: isOwnerShop
        ? (messages['common.myWorkspace'] as string)
        : (messages['common.personnel'] as string),
      children: isOwnerShop ? (
        <Workspace
          form={form}
          avatar={avatarWorkspace}
          handleUpdateAvatarWorkspace={handleUpdateAvatarWorkspace}
          beforeUpload={beforeUpload}
          handleFieldsChange={handleFieldsChange}
          user={user}
          handleOpenOTP={handleOpenOTP}
          handleVerifyEmail={handleVerifyEmail}
          handleDeleteAvatar={handleDeleteAvatar}
        />
      ) : (
        <Employees
          form={form}
          avatar={user?.avatar}
          user={user}
          handleOpenOTP={handleOpenOTP}
          handleVerifyEmail={handleVerifyEmail}
        />
      ),
    },
  ];

  return (
    <>
      {loading && <AppLoader />}
      <Tabs
        defaultActiveKey={activeTab}
        items={items}
        onChange={onChange}
        className="tab_info"
        destroyInactiveTabPane={false}
      />
      <AppModalV3 {...modalProps} />

      <AppModal
        title={messages['common.enterOTP'] as string}
        openModal={openOTP}
        setOpenModal={setOpenOTP}
        submitText={messages['common.submit'] as string}
        handleSubmit={handleSubmitOTP}
        disabled={disabled}
      >
        <ConfirmOTP
          user={user}
          isCounting={isCounting}
          seconds={seconds}
          handleResendOTP={handleResendOTP}
          form={form}
          setDisabled={setDisabled}
          setOtpCode={setOtpCode}
          activeTab={activeTab}
          valueType={valueType}
        />
      </AppModal>
    </>
  );
};
export default AccoutInfomation;
