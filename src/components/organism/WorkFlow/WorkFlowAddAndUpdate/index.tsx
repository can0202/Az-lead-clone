import { useIntl } from 'react-intl';
import { Col, message, Row } from 'antd';
import { useDispatch } from 'react-redux';
import { FormInstance } from 'antd/lib';
import React, { useEffect, useState } from 'react';

import { onGetWorkflowDetail } from 'redux/actions/Workflow';
import Validators from 'shared/validators';
import AppForm from 'components/atoms/AppForm';
import AppFormItem from 'components/atoms/AppFormItem';
import AppInput from 'components/atoms/AppInput';
import AppTextArea from 'components/atoms/AppTextArea';
import useFormMessage from '@crema/utility/hooks/useFormMessage';
import AppLoader from '@crema/components/AppLoader';

import ColorPickerTable from '../ColorPickerTable';

type PropsTypes = {
  workflowCode: any;
  form: FormInstance;
  dataSource: any;
  setDataSource: (dataSource: any) => void;
  setIsOpen: (isOpen: boolean) => void;
  handleFieldsChange: (e: any) => void;
};

const WorkFlowAddAndUpdate = (props: PropsTypes) => {
  const dispatch = useDispatch();
  const { workflowCode, form, dataSource, setDataSource, handleFieldsChange } =
    props;
  const { messages } = useIntl();
  const { formatRequiredLabelId: frl, formatRequiredMessageId: frm } =
    useFormMessage();
  const [loading, setLoading] = useState(false);
  const [count, setCount] = useState(0);
  const [isInUse, setIsInUse] = useState(false);
  const [workflowDetail, setWorkflowDetail] = useState<any>(null);

  const fetchWorkFlowDetails = async (workflowCode: string) => {
    if (!workflowCode) {
      form.resetFields();
      setDataSource([]);
      return;
    }
    setLoading(true);
    const res: any = (await dispatch(onGetWorkflowDetail(workflowCode))) ?? {};

    const dataSource: any = [];
    const usedStatus = res?.usedStatus;

    res?.workflowDetails?.forEach((item: any, index: any) => {
      dataSource.push({
        ...item,
        key: index + 1,
        index: index + 1,
        value: item?.name || index + 1,
        id: index + 1,
        usedStatus: usedStatus,
      });
    });
    setIsInUse(usedStatus?.code === '2');
    setDataSource(dataSource);
    form?.setFieldsValue({
      name: res?.name,
      description: res?.description,
    });
    setWorkflowDetail(res);
    setLoading(false);
  };

  const handleAdd = () => {
    const hasEmptyData = dataSource?.some((item: any) => !item?.value);
    if (hasEmptyData) {
      message.error('Vui lòng nhập đủ thông tin của hàng hiện tại');
      return;
    }
    const newData = {
      id: dataSource?.length + 1,
      key: dataSource?.length + 1,
      index: dataSource?.length + 1,
      value: '',
      color: '#316585',
    };
    setDataSource([...dataSource, newData]);
    setCount(count + 1);
  };

  useEffect(() => {
    fetchWorkFlowDetails(workflowCode);
  }, [workflowCode]);

  if (loading) return <AppLoader />;

  return (
    <AppForm form={form} onFieldsChange={handleFieldsChange} preserve={false}>
      <Row gutter={[0, 24]} hidden={loading} style={{ marginBottom: '24px' }}>
        <Col xs={24}>
          <AppFormItem
            name={'name'}
            label={frl('common.workflowName')}
            rules={[
              { required: true, message: frm('common.workflowName') },
              {
                validator: (_, v) => {
                  return Validators.Emoji(v);
                },
                message:
                  'Tên quy trình công việc không được chứa ký tự đặc biệt',
              },
            ]}
            normalize={(value) => value.trimStart()}
          >
            <AppInput
              type="text"
              placeholder={messages['common.workflowNameHint'] as string}
              maxLength={255}
            />
          </AppFormItem>
        </Col>
        <Col xs={24}>
          <AppFormItem
            name={'description'}
            label={messages['common.description'] as string}
          >
            <AppTextArea
              rows={5}
              placeholder={messages['common.descriptionHint'] as string}
            />
          </AppFormItem>
        </Col>
      </Row>
      <ColorPickerTable
        isInUse={isInUse}
        workflowDetail={workflowDetail}
        dataSource={dataSource}
        setDataSource={setDataSource}
        handleAdd={handleAdd}
      />
    </AppForm>
  );
};

export default WorkFlowAddAndUpdate;
