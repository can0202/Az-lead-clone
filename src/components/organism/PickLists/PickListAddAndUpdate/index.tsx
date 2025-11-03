import { Col, Row } from 'antd';
import { useIntl } from 'react-intl';
import { FormInstance } from 'antd/lib';
import React, { memo } from 'react';

import AppForm from 'components/atoms/AppForm';
import AppFormItem from 'components/atoms/AppFormItem';
import AppInput from 'components/atoms/AppInput';
import AppTextArea from 'components/atoms/AppTextArea';
import AppTypo from 'components/atoms/AppTypo';
import useFormMessage from '@crema/utility/hooks/useFormMessage';
import AppDndContext from 'components/molecules/AppDndContext';
import AppTable from 'components/atoms/AppTable';
import AppLoader from '@crema/components/AppLoader';
import AppButton from 'components/atoms/AppButton';

import usePickListAddAndUpdate from './usePickListAddAndUpdate';

type PropsTypes = {
  record: any;
  form: FormInstance;
  handleCheckFormData: () => void;
  dataSource: any;
  setDataSource: (dataSource: any) => void;
};

const PickListAddAndUpdate = (props: PropsTypes) => {
  const { record, form, handleCheckFormData, dataSource, setDataSource } =
    props;
  const { messages } = useIntl();
  const { formatRequiredLabelId: frl, formatRequiredMessageId: frm } =
    useFormMessage();

  const { loading, columns, components, handleAdd, handleSave } =
    usePickListAddAndUpdate(form, record, dataSource, setDataSource);

  const editableColumns = columns?.map((col) => {
    if (!col.editable) {
      return col;
    }
    return {
      ...col,
      onCell: (record) => ({
        record,
        editable: col.editable,
        dataIndex: col.dataIndex,
        title: col.title,
        handleSave,
      }),
    };
  });

  if (loading) return <AppLoader />;
  return (
    <AppForm form={form} onFieldsChange={handleCheckFormData} preserve={false}>
      <Row gutter={[0, 24]} hidden={loading} style={{ marginBottom: '24px' }}>
        <Col xs={24}>
          <AppFormItem
            id="name"
            name={'name'}
            label={frl('common.listName')}
            rules={[{ required: true, message: frm('common.listName') }]}
          >
            <AppInput
              type="text"
              placeholder={messages['common.listNameHint'] as string}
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
      <AppDndContext dataSource={dataSource} setDataSource={setDataSource}>
        <AppTable
          loading={loading}
          style={{ marginTop: 0 }}
          total={dataSource?.length}
          components={components}
          columns={editableColumns}
          dataSource={dataSource}
          pagination={false}
          isPagination={false}
          showResult={false}
          isFullScreen={false}
          leftToolbarAppend={
            <AppTypo variant="p-md-med">
              {messages['common.dataTypeDetail'] as string}
            </AppTypo>
          }
          rightToolbarAppend={
            <AppButton
              type="primary"
              onClick={handleAdd}
              style={{ width: 'auto' }}
            >
              Thêm
            </AppButton>
          }
          scroll={{ y: 190 }}
        />
      </AppDndContext>
    </AppForm>
  );
};

export default memo(PickListAddAndUpdate); // PickListAddAndUpdate;
