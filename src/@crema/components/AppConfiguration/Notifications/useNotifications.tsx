import { useEffect, useState } from 'react';
import { AppConfigType } from '../types';
import { onGetEmLoggedNotificationsSetting } from 'redux/actions/General';
import { useDispatch, useSelector } from 'react-redux';
import { getOptionsByValues } from 'utils/ObjectHelper';
import { AppState } from '@auth0/auth0-react';
import { FormInstance } from 'antd/lib';
import { NotificationSettingSwitch } from './types';
import { EMAIL_STATUS } from 'components/organism/Profile/AcountInfomation/type';
import { AppModalProps } from 'components/molecules/AppModalV3';
import { useIntl } from 'react-intl';

const useNotifications = (
  form: FormInstance,
  activeKey: AppConfigType,
  setActiveKey: (key: AppConfigType) => void,
  setInformationDefault: (value: any) => void,
) => {
  const dispatch = useDispatch();
  const { currentUser } = useSelector<AppState, AppState['auth']>(
    ({ auth }) => auth,
  );
  const { categories } = useSelector<AppState, AppState['category']>(
    ({ category }) => category,
  );
  const { messages } = useIntl();
  const reminderTime = categories?.notificationReminderTimeShopCat ?? [];
  const options: Array<any> = getOptionsByValues(reminderTime);
  const [modalProps, setModalProps] = useState<AppModalProps>({});
  const [notiDisabled, setNotiDisabled] = useState(false);
  const [emailDisabled, setEmailDisabled] = useState(false);

  useEffect(() => {
    if (activeKey !== AppConfigType.NOTIFICATIONS) {
      return;
    }
    const defaultOption = options.find((item) => item.metadata === 'default');
    const defaultValues = defaultOption?.code ?? '';
    const fetchLoggedNotificationSetting = async () => {
      const res: any = await dispatch(onGetEmLoggedNotificationsSetting());
      const emailSettings = res?.emailNotificationSetting;
      const notificationSettings = res?.notificationSetting;

      const values = {
        notiIsEnable: notificationSettings?.isEnable,
        notiReminderStart:
          notificationSettings?.reminderStart?.code ?? defaultValues,
        notiReminderEnd:
          notificationSettings?.reminderEnd?.code ?? defaultValues,
        emailIsEnable: emailSettings?.isEnable,
        emailReminderStart: emailSettings?.reminderStart?.code ?? defaultValues,
        emailReminderEnd: emailSettings?.reminderEnd?.code ?? defaultValues,
      };
      form.setFieldsValue(values);
      setInformationDefault((prev) => ({
        ...prev,
        ...values,
      }));
      setNotiDisabled(!notificationSettings?.isEnable);
      setEmailDisabled(!emailSettings?.isEnable);
    };
    fetchLoggedNotificationSetting();
  }, [activeKey]);

  const handleEmailSwitchChange = (e: boolean) => {
    const emailStatus = currentUser?.emailStatus?.code;
    if (
      (emailStatus === EMAIL_STATUS.NOT_USE ||
        emailStatus === EMAIL_STATUS.NOT_VERIFIED) &&
      e
    ) {
      setModalProps({
        open: true,
        title: messages['common.notifications'] as string,
        onOk: () => {
          setModalProps((prev) => ({ ...prev, open: false }));
          setActiveKey(AppConfigType.ACCOUNT_INFOMATION);
        },
        onCancel: () => {
          setModalProps((prev) => ({ ...prev, open: false }));
        },
        onClosable: () => {
          setModalProps((prev) => ({ ...prev, open: false }));
        },
        okText: messages['common.updateEmail'] as string,
        cancelText: messages['common.later'] as string,
        children:
          'Tài khoản của bạn chưa có thông tin email hoặc email chưa được xác thực. Vui lòng cập nhật và xác thực email để nhận thông báo từ hệ thống.',
      });
      form.setFieldsValue({
        emailIsEnable: false,
      });
      return;
    }
    form.setFieldsValue({
      emailIsEnable: e,
    });
    setEmailDisabled(!e);
  };

  const handleNotifySwitchChange = (e: boolean) => {
    setNotiDisabled(!e);
    form.setFieldsValue({
      [NotificationSettingSwitch.NOTI]: e,
    });
  };
  return {
    modalProps,
    form,
    options,
    notiDisabled,
    emailDisabled,
    handleEmailSwitchChange,
    handleNotifySwitchChange,
  };
};

export default useNotifications;
