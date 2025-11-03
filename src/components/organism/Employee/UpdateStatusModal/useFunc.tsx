import { Form } from 'antd';
import { useEffect, useState } from 'react';
import { useIntl } from 'react-intl';
import { useDispatch } from 'react-redux';

import { AppModalProps } from 'components/molecules/AppModalV3';
import AppTitleLable from 'components/atoms/AppTitleLable';
import {
  onGetEmployeeStatus,
  onUpdateStatusEmployees,
} from 'redux/actions/Employees';
import { EmployeeStatus } from 'shared/constants/AppStatus';

const useFunc = (
  info: any,
  isOpen: boolean,
  setIsOpen: (disabled: boolean) => void,
) => {
  const dispatch = useDispatch();
  const { messages } = useIntl();
  const [loading, setLoading] = useState(false);
  const [form] = Form.useForm();
  const [warningText, setWarningText] = useState(false);
  const [statusOptions, setStatusOptions] = useState<
    Array<{ label: string; value: string; metadata: string }>
  >([]);
  const [modalProps, setModalProps] = useState<AppModalProps>({
    title: <AppTitleLable title={'common.updateStatusEmployee'} />,
    okText: messages['common.agree'] as string,
    cancelText: messages['common.cancel'] as string,
    disabled: false,
  });

  useEffect(() => {
    if (isOpen) {
      fetchEmployeeStatus();
    }
  }, [isOpen]);

  const fetchEmployeeStatus = async () => {
    setLoading(true);
    const code = info?.record?.code;
    const res: any = await dispatch(onGetEmployeeStatus(code));
    if (res?.listUpdateEmplyeeStatus) {
      const listUpdateEmplyeeStatus = res?.listUpdateEmplyeeStatus;
      const filteredStatusOptions = listUpdateEmplyeeStatus
        ?.filter((item: any) => item?.code !== 1 && item?.code !== 2)
        .map((item: any) => ({
          label: item?.name,
          value: item?.code,
          metadata: item?.metadata,
        }));
      setStatusOptions(filteredStatusOptions);
    }
    const { record } = info;
    const status = record?.status?.code || '';
    form.setFieldsValue({ status });
    setLoading(false);
  };

  const handleChangeStatus = (value) => {
    const { status } = form.getFieldsValue();
    setWarningText(
      status == EmployeeStatus.QUIT || status == EmployeeStatus.RETIREMENT,
    );
    handleChangeModalProps({
      disabled: !status,
    });
  };

  const handleSubmit = async () => {
    handleChangeModalProps({ confirmLoading: true });
    const { status } = form.getFieldsValue();
    const params = {
      status: {
        code: status,
      },
      code: info?.record?.code,
    };
    await dispatch(onUpdateStatusEmployees(params));
    handleChangeModalProps({ confirmLoading: false });
    setWarningText(false);
    setIsOpen(false);
    form.resetFields();
    info.action();
  };

  const handleClose = () => {
    setIsOpen(false);
    setWarningText(false);
  };
  const handleChangeModalProps = (props: AppModalProps) => {
    setModalProps((pre) => ({ ...pre, ...props }));
  };

  return {
    modalProps,
    loading,
    form,
    warningText,
    statusOptions,
    handleSubmit,
    handleClose,
    handleChangeStatus,
  };
};

export default useFunc;
