import { Col, Row } from 'antd';
import { FormInstance } from 'antd/lib';
import { useSelector } from 'react-redux';
import { AppState } from '@auth0/auth0-react';
import { Dispatch, SetStateAction } from 'react';

import AppForm from 'components/atoms/AppForm';
import AppCollapse from 'components/atoms/AppCollapse';
import AppLoader from '@crema/components/AppLoader';
import { ActionType, API_RESPONSE_CODE } from 'shared/constants/AppVariables';
import ErrorResponse from 'components/molecules/ErrorResponse';
import AppButtonIconAdd from 'components/atoms/AppButtonIconAdd';
import { AppModalProps } from 'components/molecules/AppModalV3';

import useFunc from './useFunc';
import GeneralInfo from './GeneralInfo';
import CustomerCare from './CustomerCare';
import AdditionalInformation from './AdditionalInformation';
import ContactPerson from './ContactPerson';
import styles from './style.module.scss';

type PropsTypes = {
  form: FormInstance;
  info: any;
  fileList: Array<any>;
  setFileList: Dispatch<SetStateAction<Array<any>>>;
  handleChangeModalProps: (values: AppModalProps) => void;
};
const CustomerAddAndUpdate = (props: PropsTypes) => {
  const { form, info, fileList, setFileList, handleChangeModalProps } = props;
  const { menuPermissions } = useSelector<AppState, AppState['auth']>(
    ({ auth }) => auth,
  );
  const permission: Array<string> = menuPermissions
    ? menuPermissions['customers']
    : [];
  const {
    res,
    loading,
    renderLoading,
    customerDetails,
    propertyList,
    districtOptions,
    wardOptions,
    thumbnailAvatar,
    setThumbnailAvatar,
    handleSetFormData,
    handleFieldsChange,
    customerContacts,
    isClick,
    setIsClick,
  } = useFunc(form, info, setFileList, handleChangeModalProps);

  if (
    (res?.code != API_RESPONSE_CODE.SUCCESS || res?.subCode) &&
    !loading &&
    info?.type == ActionType.EDIT
  ) {
    return <ErrorResponse data={res} />;
  }

  const itemsCollapse = [
    {
      key: '1',
      label: 'I. Thông tin chung',
      children: (
        <GeneralInfo
          permission={permission}
          form={form}
          info={info}
          customerDetails={customerDetails}
          districtOptions={districtOptions}
          wardOptions={wardOptions}
          propertyList={propertyList}
          thumbnailAvatar={thumbnailAvatar}
          setThumbnailAvatar={setThumbnailAvatar}
          handleSetFormData={handleSetFormData}
        />
      ),
    },
    {
      key: '2',
      label: 'II. Chăm sóc khách hàng',
      children: (
        <CustomerCare
          permission={permission}
          info={info}
          form={form}
          customerDetails={customerDetails}
          handleSetFormData={handleSetFormData}
        />
      ),
    },
  ];

  const itemsCollapseRight = [
    {
      key: '3',
      label: 'III. Thông tin bổ sung',
      children: (
        <AdditionalInformation
          fileList={fileList}
          setFileList={setFileList}
          propertyList={propertyList}
          handleSetFormData={handleSetFormData}
        />
      ),
    },
    {
      key: '4',
      label: (
        <div
          style={{
            display: 'flex',
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <p className="mb-0 ant-collapse-header-text">
            IV. Thông tin người liên hệ
          </p>
          <AppButtonIconAdd onClick={() => setIsClick(true)} />
        </div>
      ),
      children: (
        <ContactPerson
          isClick={isClick}
          setIsClick={setIsClick}
          customerContacts={customerContacts}
          handleSetFormData={handleSetFormData}
        />
      ),
    },
  ];

  return loading || renderLoading ? (
    <AppLoader />
  ) : (
    <AppForm
      form={form}
      onFieldsChange={handleFieldsChange}
      preserve={false}
      hidden={loading || renderLoading}
    >
      <Row gutter={[16, 16]} className={styles.collapse_customer}>
        <Col xs={24} md={24} lg={24} xl={16} className={styles.left_content}>
          <AppCollapse
            items={itemsCollapse}
            defaultActiveKey={itemsCollapse?.map((item) => item?.key)}
          />
        </Col>
        <Col xs={24} md={24} lg={24} xl={8} className={styles.right_content}>
          <AppCollapse
            items={itemsCollapseRight}
            defaultActiveKey={itemsCollapseRight?.map((item) => item?.key)}
          />
        </Col>
      </Row>
    </AppForm>
  );
};
export default CustomerAddAndUpdate;
