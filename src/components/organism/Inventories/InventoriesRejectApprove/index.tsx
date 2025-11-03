import { Col, FormInstance, Row } from 'antd';
import { debounce } from 'lodash';
import { memo } from 'react';

import useFormMessage from '@crema/utility/hooks/useFormMessage';
import AppForm from 'components/atoms/AppForm';
import AppFormItem from 'components/atoms/AppFormItem';
import AppText from 'components/atoms/AppText';
import AppTextArea from 'components/atoms/AppTextArea';
import { AppModalProps } from 'components/molecules/AppModalV3';

type InventoriesRejectApprove = {
  form: FormInstance;
  record: any;
  handleChangeModalProps: (props: AppModalProps) => void;
};
const InventoriesRejectApprove = (props: InventoriesRejectApprove) => {
  const { form, record, handleChangeModalProps } = props;
  const {
    formatRequiredLabelId: frl,
    formatRequiredMessageId: frm,
    formatSelectRequiredMessageId: fsrm,
  } = useFormMessage();
  const handleTextAreaChange = debounce((e) => {
    handleChangeModalProps({
      disabled: !e.target.value,
    });
  }, 200);
  return (
    <AppForm form={form}>
      <Row gutter={[0, 24]}>
        <Col xs={24}>
          <AppText>
            Bạn có chắc chắn muốn từ chối duyệt sản phẩm
            <strong>{` ${record?.productCode} ${record?.name ? ' - ' + record?.name : ''}`}</strong>{' '}
            không?
          </AppText>
        </Col>
        <Col xs={24}>
          <AppFormItem name={'reason'} label={frl('common.rejectReason')}>
            <AppTextArea
              onChange={handleTextAreaChange}
              placeholder="Nhập lý do từ chối"
            />
          </AppFormItem>
        </Col>
      </Row>
    </AppForm>
  );
};
export default memo(InventoriesRejectApprove);
