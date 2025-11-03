import { Form } from 'antd';
import { useState } from 'react';
import { useIntl } from 'react-intl';
import { useDispatch } from 'react-redux';

import { AppModalProps } from 'components/molecules/AppModalV3';
import {
  onGetRolesPermission,
  onUpdateRolePermissions,
} from 'redux/actions/Roles';

const usePropertyModal = (
  record: any,
  setIsOpen: (isOpen: boolean) => void,
) => {
  const dispatch = useDispatch();
  const { messages } = useIntl();
  const [form] = Form.useForm();
  const [modalProps, setModalProps] = useState<AppModalProps>({
    okText: messages['common.save'] as string,
    cancelText: messages['common.cancel'] as string,
    width: 720,
    styles: {
      body: {
        height: 495,
        overflow: 'hidden',
      },
    },
  });

  const [modalPropsDirty, setModalPropsDirty] = useState<AppModalProps>({
    open: false,
    title: messages['common.notifications'] as string,
    onOk: () => {
      setModalPropsDirty((prev) => ({ ...prev, open: false }));
    },
    onCancel: () => {
      setModalPropsDirty((prev) => ({ ...prev, open: false }));
    },
    onClosable: () => {
      setModalPropsDirty((prev) => ({ ...prev, open: false }));
    },
    okText: messages['common.agree'] as string,
    cancelText: messages['common.cancel'] as string,
    children: 'Thông tin chưa được lưu lại. Bạn có chắc chắn muốn thoát?',
  });

  const [funcCode, setFuncCode] = useState('');
  const [submitData, setSubmitData] = useState<Array<any>>([]);
  const [submitDataDefault, setSubmitDataDefault] = useState<Array<any>>([]);

  const handleSubmit = async (): Promise<void> => {
    const values: Array<any> = [];
    submitData?.map((item: any) => {
      values.push({
        code: item.code,
        value: item.value,
      });
      const subActions = item?.subActions || [];
      subActions?.map((subAction: any) => {
        values.push({
          code: subAction.code,
          value: subAction.value,
        });
      });
    });
    const reqParams = {
      role: {
        code: record?.code,
      },
      permissions: [
        {
          code: funcCode,
          values: values,
        },
      ],
    };
    const res: any = await dispatch(onUpdateRolePermissions(reqParams));
    setSubmitDataDefault(submitData);
    if (res) {
      await dispatch(onGetRolesPermission());
    }
  };

  const handleClose = (): void => {
    if (handleCheckIsDirty()) {
      setModalPropsDirty((prev) => ({
        ...prev,
        open: true,
        onOk: () => {
          setModalPropsDirty((prev) => ({ ...prev, open: false }));
          form.resetFields();
          setIsOpen(false);
        },
      }));
    } else {
      form.resetFields();
      setIsOpen(false);
    }
  };

  const handleCheckIsDirty = () => {
    return submitData.some(
      (obj1, index) => obj1.value !== submitDataDefault[index]?.value,
    );
  };

  const handleChangeModalProps = (props: AppModalProps) => {
    setModalProps((pre) => ({ ...pre, ...props }));
  };

  return {
    form,
    modalPropsDirty,
    modalProps,
    handleSubmit,
    handleClose,

    funcCode,
    setFuncCode,

    submitData,
    setSubmitData,

    submitDataDefault,
    setSubmitDataDefault,

    handleChangeModalProps,
  };
};

export default usePropertyModal;
