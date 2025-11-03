import React, { useState } from 'react';
import { Form, Image, Input } from 'antd';
import { FormInstance, InputProps } from 'antd/lib';
import { useIntl } from 'react-intl';
import { RightOutlined } from '@ant-design/icons';

import AppModalV3, { AppModalProps } from 'components/molecules/AppModalV3';
import SelectCoordinates from 'components/molecules/SelectCoordinates';
import MapIcon from 'assets/inventories/map.svg';

import styles from './style.module.scss';
type AppInputMapProps = {
  mainForm: FormInstance;
  handleFieldsChange: (e: any) => void;
};
const AppInputMap = (props: InputProps & AppInputMapProps) => {
  const { id, mainForm, handleFieldsChange } = props;
  const [form] = Form.useForm();
  const { messages } = useIntl();
  const [modalProps, setModalProps] = useState<AppModalProps>({});

  const handleOpenModal = () => {
    const defaultValue = mainForm.getFieldValue(id);
    setModalProps({
      title: messages['common.coordinates'] as string,
      open: true,
      onOk: () => {
        const formData = form.getFieldsValue();
        const coordinates = formData?.coordinates;
        mainForm.setFieldsValue({ [id]: coordinates });
        const data = {
          name: [id],
          value: coordinates,
        };
        handleFieldsChange([data]);
        setModalProps((pre) => ({ ...pre, open: false }));
        form.resetFields();
      },
      onCancel: () => {
        form.resetFields();
        setModalProps((pre) => ({ ...pre, open: false }));
      },
      children: <SelectCoordinates form={form} defaultValue={defaultValue} />,
      onClosable: () => {
        form.resetFields();
        setModalProps((pre) => ({ ...pre, open: false }));
      },
      okText: messages['common.submit'] as string,
      cancelText: messages['common.cancel'] as string,
      destroyOnClose: true,
    });
  };
  return (
    <>
      <AppModalV3 {...modalProps} />
      <Input
        allowClear
        className={styles.app_input}
        autoComplete="none"
        maxLength={255}
        suffix={
          <Image
            preview={false}
            src={MapIcon.src}
            onClick={handleOpenModal}
            style={{ cursor: 'pointer' }}
          />
        }
        {...props}
      />
    </>
  );
};

export default AppInputMap;
