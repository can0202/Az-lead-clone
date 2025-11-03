import { AppState } from '@auth0/auth0-react';
import { Form } from 'antd';
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import { onUpdateSetting } from 'redux/actions/General';

const useGeneral = () => {
  const dispatch = useDispatch();
  const [form] = Form.useForm();
  const { currentUser } = useSelector<AppState, AppState['auth']>(
    ({ auth }) => auth,
  );
  const [timeOptions, setTimeOptions] = useState<
    { label: string; value: string }[]
  >([
    {
      label: '1',
      value: '1',
    },
    {
      label: '2',
      value: '2',
    },
    {
      label: '4',
      value: '4',
    },
  ]);

  const [taskReminderTime, setTaskReminderTime] = useState(1);
  const [emailNotificationLoading, setEmailNotificationLoading] =
    useState(false);
  const [enabledTaskReminderNotification, setEnabledTaskReminderNotification] =
    useState(false);
  const handleChangeEmailNotificationSwitch = async (e) => {
    setEmailNotificationLoading(true);
    const code = currentUser?.settings?.code;
    const reqParams = {
      code: code,
      taskSetting: {
        enabledTaskReminderNotification: e,
        taskReminderTime: taskReminderTime ?? 1,
      },
    };
    const res: any = await dispatch(onUpdateSetting(reqParams));
    setEnabledTaskReminderNotification(res ? e : !e);
    setEmailNotificationLoading(false);
    // handleGetUserInfo();
  };

  const handleChangeTaskReminderTime = async (value) => {
    const code = currentUser?.settings?.code;
    const reqParams = {
      code: code,
      taskSetting: {
        enabledTaskReminderNotification: enabledTaskReminderNotification,
        taskReminderTime: value ?? 1,
      },
    };
    const res: any = await dispatch(onUpdateSetting(reqParams));
    if (res) setTaskReminderTime(value);
  };

  useEffect(() => {
    if (currentUser) {
      const settings = currentUser.settings;
      const taskSetting = settings?.taskSetting;
      setEnabledTaskReminderNotification(
        taskSetting?.enabledTaskReminderNotification ? true : false,
      );
      setTaskReminderTime(taskSetting?.taskReminderTime);
    }
  }, [currentUser]);

  return {
    form,
    timeOptions,
    enabledTaskReminderNotification,
    handleChangeEmailNotificationSwitch,
    emailNotificationLoading,
    taskReminderTime,
    handleChangeTaskReminderTime,
  };
};

export default useGeneral;
