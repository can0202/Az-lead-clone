import { Col, Row, Skeleton } from 'antd';

import AppTypo from 'components/atoms/AppTypo';
import AppForm from 'components/atoms/AppForm';
import AppFormItem from 'components/atoms/AppFormItem';
import AppSelect from 'components/atoms/AppSelect';
import useFormMessage from '@crema/utility/hooks/useFormMessage';
import AppText from 'components/atoms/AppText';
import AppModalV3 from 'components/molecules/AppModalV3';

import useFunc from './useFunc';

type PropsTypes = {
  info: any;
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
  handleClose?: () => void;
  zIndex?: number;
};
const UpdateStatusModal = (props: PropsTypes) => {
  const { info, isOpen, setIsOpen } = props;
  const {
    modalProps,
    loading,
    form,
    warningText,
    statusOptions,
    handleSubmit,
    handleClose,
    handleChangeStatus,
  } = useFunc(info, isOpen, setIsOpen);

  const { formatRequiredLabelId: frl } = useFormMessage();

  return (
    <AppModalV3
      open={isOpen}
      onOk={handleSubmit}
      onCancel={handleClose}
      onClosable={handleClose}
      width={480}
      styles={{ body: { minHeight: 150 } }}
      {...modalProps}
    >
      {loading && <Skeleton active paragraph={{ rows: 2 }} />}
      <Row gutter={[0, 24]} hidden={loading}>
        <Col xs={24}>
          <AppText>
            Vui lòng chọn trạng thái mới cho nhân sự{' '}
            <strong>{`${info?.record?.name ?? info?.record?.phone}`}</strong>:
          </AppText>
        </Col>
        <Col xs={24}>
          <AppForm form={form}>
            <AppFormItem
              name="status"
              label={frl('common.status')}
              rules={[
                {
                  required: true,
                  message: 'Trạng thái bắt buộc chọn!',
                },
              ]}
              extra={
                warningText && (
                  <AppTypo variant="p-md-reg">
                    <span style={{ color: '#D92938' }}>
                      Lưu ý:{' '}
                      {
                        statusOptions?.find(
                          (option) =>
                            option.value === form.getFieldValue('status'),
                        )?.metadata
                      }
                    </span>
                  </AppTypo>
                )
              }
            >
              <AppSelect
                options={statusOptions || []}
                placeholder="Chọn trạng thái"
                onChange={handleChangeStatus}
              />
            </AppFormItem>
          </AppForm>
        </Col>
      </Row>
    </AppModalV3>
  );
};

export default UpdateStatusModal;
