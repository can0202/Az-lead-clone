import { useIntl } from 'react-intl';
import { Col, Row } from 'antd';
import { FormInstance } from 'antd/lib';

import { onGetInventories } from 'redux/actions/Inventory';
import { onGetTags } from 'redux/actions/Tag';
import { CustomerPermission } from 'shared/constants/AppPermission';
import { ActionType } from 'shared/constants/AppVariables';
import useFormMessage from '@crema/utility/hooks/useFormMessage';
import AppFormItem from 'components/atoms/AppFormItem';
import AppInput from 'components/atoms/AppInput';
import AppSelect from 'components/atoms/AppSelect';
import Validators from 'shared/validators';
// import EmptyAvatar from 'assets/profile/empty-avatar.svg';
// import camera from 'assets/image/camera_upload.png';
import RenderAtorms from 'components/molecules/RenderAtorms';
import AppSelectLoadMore from 'components/atoms/AppSelectLoadMore';
import OptionInventoriesRender from 'components/molecules/OptionInventoriesRender';
import AppUploadAvatar from 'components/molecules/AppUploadAvatar';

import styles from './style.module.scss';
import useCustomerAddAndUpdate from './useFunc';

type PropsTypes = {
  permission: Array<string>;
  form: FormInstance;
  info: any;
  customerDetails: any;
  thumbnailAvatar;
  setThumbnailAvatar: any;
  handleSetFormData: (dataItems: Array<{ key: string; value: any }>) => void;
  propertyList: Array<any>;
  wardOptions: Array<any>;
  districtOptions: Array<any>;
};
const GeneralInfo = (props: PropsTypes) => {
  const { messages } = useIntl();
  const {
    formatRequiredLabelId: frl,
    formatRequiredMessageId: frm,
    formatSelectRequiredMessageId: fsrm,
  } = useFormMessage();
  const {
    info,
    permission,
    form,
    customerDetails,
    thumbnailAvatar,
    setThumbnailAvatar,
    propertyList,
    wardOptions,
    districtOptions,
    handleSetFormData,
  } = props;
  const propertyListFilter = propertyList.filter(
    (item) => item?.sectionInForm === '1',
  );

  const {
    statusOptions,

    initTags,
    tagSearchParams,
    setTagSearchParams,

    onUploadAvatar,
    handleDeleteAvatar,
    customerTypeOptions,

    initInventories,
    inventoriesSearchParams,
    setInventoriesSearchParams,

    initProjects,
    projectSearchParams,
    setProjectSearchParams,
    windowWidth,
  } = useCustomerAddAndUpdate(
    info,
    form,
    customerDetails,
    handleSetFormData,
    setThumbnailAvatar,
  );

  return (
    <Row gutter={[16, 16]} align={'middle'} style={{ marginBottom: 24 }}>
      <Col xs={24} className={styles.col_upload}>
        <AppFormItem name="avatar">
          <AppUploadAvatar
            avatar={thumbnailAvatar?.url}
            onUploadAvatar={onUploadAvatar}
            name={customerDetails?.name}
            isShowDelete={true}
            onDeleteAvatar={handleDeleteAvatar}
          />
        </AppFormItem>
      </Col>
      <Col xs={24}>
        <Row gutter={[16, 8]}>
          <Col xs={24} sm={12}>
            <AppFormItem
              name="name"
              label={frl('common.fullName')}
              normalize={(value) => value.trimStart()}
              rules={[
                {
                  required: true,
                  whitespace: true,
                  message: frm('common.fullName'),
                },
              ]}
            >
              <AppInput
                allowClear
                type="text"
                maxLength={255}
                placeholder={messages['common.fullNameHint'] as string}
              />
            </AppFormItem>
          </Col>
          <Col xs={24} sm={12}>
            <AppFormItem
              name="phone"
              label={frl('common.phone')}
              rules={[
                { required: true, message: frm('common.phone') },
                {
                  validator: (_, v) => Validators.PhoneNumber(v),
                  message: messages['validator.phone'] as string,
                },
              ]}
            >
              <AppInput
                allowClear
                type="text"
                placeholder={messages['common.phoneHint'] as string}
                maxLength={15}
                disabled={customerDetails?.isDisabledViewContact == true}
              />
            </AppFormItem>
          </Col>
          <Col xs={24} sm={12}>
            <AppFormItem
              name="email"
              label={messages['common.email'] as string}
              rules={[
                {
                  validator: (_, v) => {
                    if (v) return Validators.Email(v);
                  },
                  message: messages['validator.email'] as string,
                },
              ]}
            >
              <AppInput
                allowClear
                type="text"
                placeholder={messages['common.emailHint'] as string}
                maxLength={100}
                disabled={customerDetails?.isDisabledViewContact == true}
              />
            </AppFormItem>
          </Col>
          <Col xs={24} sm={12}>
            <AppFormItem
              name="customerType"
              label={frl('common.customerType')}
              rules={[{ required: true, message: frm('common.customerType') }]}
            >
              <AppSelect
                allowClear
                options={customerTypeOptions}
                placeholder={messages['common.customerTypeHint'] as string}
              />
            </AppFormItem>
          </Col>

          <Col xs={24} sm={12}>
            <AppFormItem
              name="status"
              label={frl('common.status')}
              rules={[{ required: true, message: frm('common.status') }]}
            >
              <AppSelect
                allowClear
                disabled={
                  !permission?.includes(CustomerPermission.UPDATE_STATUS) &&
                  info?.type == ActionType.EDIT
                }
                options={statusOptions}
                placeholder={messages['common.statusHint'] as string}
              />
            </AppFormItem>
          </Col>
          <Col xs={24} sm={12}>
            <AppFormItem name="tags" label={messages['common.tags'] as string}>
              <AppSelectLoadMore
                mode="multiple"
                allowClear
                disabled={
                  !permission?.includes(CustomerPermission.ATTACH_TAGS) &&
                  info?.type == ActionType.EDIT
                }
                defaultValue={initTags}
                onGetOptions={onGetTags}
                searchParams={tagSearchParams}
                placeholder={messages['common.tagsHint'] as string}
              />
            </AppFormItem>
          </Col>
          <Col xs={24} sm={12}>
            <AppFormItem
              name="inventoryInterested"
              label={messages['common.interestedInventories'] as string}
            >
              <AppSelectLoadMore
                allowClear
                mode="multiple"
                disabled={
                  !permission?.includes(
                    CustomerPermission.ADD_INVENTORY_INTERESTED,
                  ) && info?.type == ActionType.EDIT
                }
                defaultValue={initInventories}
                onGetOptions={onGetInventories}
                searchParams={inventoriesSearchParams}
                placeholder={
                  messages['common.interestedInventoriesHint'] as string
                }
                optionRender={(option) => (
                  <OptionInventoriesRender option={option} />
                )}
                useForInventories={true}
              />
            </AppFormItem>
          </Col>

          <RenderAtorms
            dataSource={propertyListFilter}
            districtOptions={districtOptions}
            wardOptions={wardOptions}
            responsiveCol={{ xs: 24, sm: 12, md: 12, xl: 12 }}
          />
        </Row>
      </Col>
    </Row>
  );
};

export default GeneralInfo;
