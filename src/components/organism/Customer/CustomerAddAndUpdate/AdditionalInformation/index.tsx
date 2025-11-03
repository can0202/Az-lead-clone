import { Col, Row } from 'antd';
import { useIntl } from 'react-intl';

import AppSelect from 'components/atoms/AppSelect';
import AppFormItem from 'components/atoms/AppFormItem';
import AppTextArea from 'components/atoms/AppTextArea';
import RenderAtorms from 'components/molecules/RenderAtorms';
import AppDraggerUploadVertical from 'components/molecules/AppDraggerUploadVertical';
import UploadNote from 'components/molecules/UploadNote';
import AppModalV3 from 'components/molecules/AppModalV3';
import FileUpload from 'components/molecules/FileUpload';
import { AttachmentType } from 'shared/constants/AppVariables';

import useAdditionalInformation from './useAdditionalInformation';

type PropsTypes = {
  fileList: Array<any>;
  setFileList: (value: Array<any>) => void;
  propertyList: Array<any>;
  handleSetFormData: (dataItems: Array<{ key: string; value: any }>) => void;
};
const AdditionalInformation = (props: PropsTypes) => {
  const { fileList, setFileList, propertyList, handleSetFormData } = props;
  const propertyListFilter = propertyList.filter(
    (item) => item?.sectionInForm === '3',
  );
  const { messages } = useIntl();
  const {
    modalProps,
    customerGroupOptions,
    customerSourceOptions,
    handleRemoveFile,
    handleCustomRequest,
  } = useAdditionalInformation(fileList, setFileList, handleSetFormData);
  return (
    <Row gutter={[16, 16]} style={{ marginBottom: 24 }}>
      <AppModalV3 {...modalProps} />
      <Col xs={24}>
        <Row gutter={[16, 8]}>
          <Col xs={24} sm={24}>
            <AppFormItem
              name="customerSource"
              label={messages['common.customerSource'] as string}
            >
              <AppSelect
                options={customerSourceOptions}
                placeholder={messages['common.customerSourceHint'] as string}
              />
            </AppFormItem>
          </Col>
          <Col xs={24} sm={24}>
            <AppFormItem
              name="customerGroup"
              label={messages['common.customerGroup'] as string}
            >
              <AppSelect
                options={customerGroupOptions}
                placeholder={messages['common.customerGroupHint'] as string}
              />
            </AppFormItem>
          </Col>
          <RenderAtorms
            dataSource={propertyListFilter}
            districtOptions={[]}
            wardOptions={[]}
            responsiveCol={{ xs: 24, sm: 24, md: 24, xl: 24 }}
          />
        </Row>
      </Col>
      <AppFormItem
        name="fileAttachments"
        label={messages['common.attachedFiles'] as string}
        style={{ display: 'none' }}
      />
      <Col xs={24}>
        <UploadNote />
        <FileUpload
          attachmentType={AttachmentType.FILE_CUSTOMER}
          fileList={fileList}
          setFileList={setFileList}
          fullWidth={true}
          acceptDelete={false}
          draggerProps={{
            maxCount: 999,
          }}
        />
      </Col>
      <Col xs={24}>
        <AppFormItem
          name="description"
          label={messages['common.notes'] as string}
        >
          <AppTextArea
            placeholder={messages['common.notesHint'] as string}
            maxLength={1500}
          />
        </AppFormItem>
      </Col>
    </Row>
  );
};
export default AdditionalInformation;
