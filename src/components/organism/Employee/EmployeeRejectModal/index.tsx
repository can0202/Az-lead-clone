import { Col, Row } from 'antd';
import { FormInstance } from 'antd/lib';
import { debounce } from 'lodash';

import useFormMessage from '@crema/utility/hooks/useFormMessage';
import AppForm from 'components/atoms/AppForm';
import AppFormItem from 'components/atoms/AppFormItem';
import AppText from 'components/atoms/AppText';
import AppTextArea from 'components/atoms/AppTextArea';
import { AppModalProps } from 'components/molecules/AppModalV3';

type PropsTypes = {
  form: FormInstance;
  record: any;
  handleChangeSecondModalProps: (values: AppModalProps) => void;
};
const EmployeeRejectModal = (props: PropsTypes) => {
  const { form, record, handleChangeSecondModalProps } = props;
  const email = record?.email || '';
  const name = record?.name || '';
  const info = email && name ? `${name} - ${email}` : email || name || '';
  const { formatRequiredLabelId: frl } = useFormMessage();
  const handleTextAreaChange = debounce((e) => {
    handleChangeSecondModalProps({
      disabled: !e.target.value,
    });
  }, 200);
  return (
    <AppForm form={form}>
      <Row gutter={[0, 24]}>
        <Col xs={24}>
          <AppText>
            Bạn có chắc chắn muốn từ chối duyệt đăng ký của
            <strong>{` ${info}`}</strong> không?
          </AppText>
        </Col>
        <Col xs={24}>
          <AppFormItem name={'reason'} label={frl('common.rejectReason')}>
            <AppTextArea
              rows={5}
              maxLength={500}
              onChange={handleTextAreaChange}
              placeholder="Nhập lý do từ chối"
            />
          </AppFormItem>
        </Col>
      </Row>
    </AppForm>
  );
};

export default EmployeeRejectModal;
