import { Col, Row } from 'antd';
import { useIntl } from 'react-intl';
import { FormInstance } from 'antd/lib';

import AppFormItem from 'components/atoms/AppFormItem';
import { onGetTags } from 'redux/actions/Tag';
import AppTypo from 'components/atoms/AppTypo';
import AppForm from 'components/atoms/AppForm';
import AppSelectLoadMore from 'components/atoms/AppSelectLoadMore';
import { AppModalProps } from 'components/molecules/AppModalV3';

import useAssignTags from './useFunc';
type AssignTagsProps = {
  form: FormInstance;
  currentTags?: Array<any>;
  handleChangeModalProps: (data: AppModalProps) => void;
};
const AssignTags = (props: AssignTagsProps) => {
  const { form, handleChangeModalProps, currentTags } = props;
  const { tagsSearchParams, initTagsOptions, handleFieldsChange } =
    useAssignTags(form, handleChangeModalProps, currentTags);
  const { messages } = useIntl();

  return (
    <Row gutter={[16, 16]}>
      <Col xs={24}>
        <AppTypo variant="p-md-med">
          Vui lòng chọn tags cho các khách hàng đã chọn:
        </AppTypo>
      </Col>
      <Col xs={24}>
        <AppForm
          form={form}
          onFieldsChange={handleFieldsChange}
          preserve={false}
        >
          <AppFormItem name="tags" label={messages['common.tags'] as string}>
            <AppSelectLoadMore
              mode="tags"
              allowClear
              onGetOptions={onGetTags}
              searchParams={tagsSearchParams}
              placeholder={messages['common.tagsHint'] as string}
              defaultValue={initTagsOptions}
            />
          </AppFormItem>
        </AppForm>
      </Col>
    </Row>
  );
};
export default AssignTags;
