import { FormInstance } from 'antd';

import useFormMessage from '@crema/utility/hooks/useFormMessage';
import AppForm from 'components/atoms/AppForm';
import AppFormItem from 'components/atoms/AppFormItem';
import AppTextArea from 'components/atoms/AppTextArea';

type RejectInventoryProps = {
  form: FormInstance;
};
const RejectInventory = (props: RejectInventoryProps) => {
  const { form } = props;
  const { formatRequiredLabelId: frl, formatRequiredMessageId: frm } =
    useFormMessage();
  return (
    <AppForm form={form}>
      <AppFormItem
        name={'reason'}
        label={frl('common.reason')}
        rules={[{ required: true, message: frm('common.reason') }]}
      >
        <AppTextArea />
      </AppFormItem>
    </AppForm>
  );
};
export default RejectInventory;
