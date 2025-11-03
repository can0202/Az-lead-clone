import { Col, FormInstance, Row } from 'antd';
import { useIntl } from 'react-intl';

import useFormMessage from '@crema/utility/hooks/useFormMessage';
import AppForm from 'components/atoms/AppForm';
import AppFormItem from 'components/atoms/AppFormItem';
import AppInput from 'components/atoms/AppInput';
import AppSelectLoadMore from 'components/atoms/AppSelectLoadMore';
import { onGetForms } from 'redux/actions/Form';
import { pageSize } from 'shared/constants/AppConst';
import { ActionType } from 'shared/constants/AppVariables';
import Validators from 'shared/validators';
type WarehouseAddAndUpdate = {
  info: any;
  form: FormInstance;
  handleFieldsChange: () => void;
};
const WarehouseAddAndUpdate = (props: WarehouseAddAndUpdate) => {
  const { info, form, handleFieldsChange } = props;
  const { messages } = useIntl();
  const formSearchParams = {
    page: 1,
    pageSize: pageSize.LOAD_MORE,
    isLoadMore: true,
    isAlphabet: true,
  };
  const {
    formatRequiredLabelId: frl,
    formatRequiredMessageId: frm,
    formatSelectRequiredMessageId: fsrm,
  } = useFormMessage();
  return (
    <AppForm form={form} onFieldsChange={handleFieldsChange} preserve={false}>
      <Row gutter={[0, 12]} align={'top'}>
        <Col xs={24}>
          <AppFormItem
            name="name"
            required={true}
            normalize={(value) => value.trimStart()}
            rules={[
              {
                required: true,
                message: frm('common.inventoryWarehouseName'),
              },
              // {
              //   validator: (_, v) => Validators.SpecialCharacter(v),
              //   message: `Tên kho hàng chỉ được chứa chữ cái, chữ số, dấu "." , "-" và "_".`,
              // },
            ]}
            label={frl('common.inventoryWarehouseName')}
          >
            <AppInput
              disabled={info.type == ActionType.VIEW}
              type="text"
              placeholder={
                messages['common.inventoryWarehouseNameHint'] as string
              }
              maxLength={255}
            />
          </AppFormItem>
        </Col>
        <Col xs={24}>
          <AppFormItem
            name="form"
            required={true}
            label={frl('common.form')}
            rules={[{ required: true, message: fsrm('common.form') }]}
          >
            <AppSelectLoadMore
              defaultValue={[]}
              onGetOptions={onGetForms}
              searchParams={formSearchParams}
              placeholder={messages['common.formHint'] as string}
            />
          </AppFormItem>
        </Col>
      </Row>
    </AppForm>
  );
};
export default WarehouseAddAndUpdate;
