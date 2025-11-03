import { memo } from 'react';
import { debounce } from 'lodash';
import { useIntl } from 'react-intl';
import { Col, FormInstance, Row, Skeleton } from 'antd';

import { ActionType, AttachmentType } from 'shared/constants/AppVariables';
import AppForm from 'components/atoms/AppForm';
import AppFormItem from 'components/atoms/AppFormItem';
import AppInput from 'components/atoms/AppInput';
import useFormMessage from '@crema/utility/hooks/useFormMessage';
import RenderAtorms from 'components/molecules/RenderAtorms';
import AppInputNumber, { NumberType } from 'components/atoms/AppInputNumber';
import AppCheckbox from 'components/atoms/AppCheckbox';
import Validators from 'shared/validators';
import AppDrawer from 'components/molecules/AppDrawer';
import { AppModalProps } from 'components/molecules/AppModalV3';
import AppCard from 'components/atoms/AppCard';
import AppSelectLoadMore from 'components/atoms/AppSelectLoadMore';
import { onSearchInventoryWarehouse } from 'redux/actions/InventoryWarehouse';
import AppText from 'components/atoms/AppText';
import AppLoader from '@crema/components/AppLoader';
import EditorV2 from 'components/atoms/EditorV2';

import useStep1 from './useStep1';
import { InfoType } from '..';

type PropsTypes = {
  info: InfoType;
  form: FormInstance;
  handleSetFormData: (dataItems: Array<{ key: string; value: any }>) => void;
  handleChangeModalProps: (value: AppModalProps) => void;
};
const Step1 = (props: PropsTypes) => {
  const { info, form, handleSetFormData, handleChangeModalProps } = props;

  const {
    loading,
    renderLoading,
    propertyList,
    handleFieldsChange,
    editorValue,
    setEditorValue,
    districtOptions,
    wardOptions,
    labelChecked,
    handleChangeLabelCheckBox,
    priceDisabled,
    setPriceDisabled,
    drawerOpen,
    setDrawerOpen,
    drawerProps,
    handleOpenDuplicateRealEstateDrawer,
    productCodeValidator,
    warehouseSearchParams,
    handleRenderFormItem,
    setLabelChecked,
    warehouseDefault,
  } = useStep1(info, form, handleSetFormData, handleChangeModalProps);
  const { messages } = useIntl();
  const {
    formatRequiredLabelId: frl,
    formatRequiredMessageId: frm,
    formatSelectRequiredMessageId: fsrm,
  } = useFormMessage();

  const handleChangeEditor = debounce((value: any) => {
    form.setFieldValue('description', value);
    form.validateFields(['description']);
  }, 200);

  const handleUpload = (loading: boolean) => {
    handleChangeModalProps({
      confirmLoading: loading,
    });
  };

  return (
    <div>
      <AppDrawer
        {...drawerProps}
        destroyOnClose
        drawerOpen={drawerOpen}
        setDrawerOpen={setDrawerOpen}
      />
      {loading && <AppLoader />}
      <AppForm
        form={form}
        onFieldsChange={handleFieldsChange}
        preserve={false}
        hidden={loading}
      >
        <AppCard
          style={{ marginBottom: 16 }}
          styles={{ body: { padding: 12 } }}
        >
          <Row gutter={[10, 8]}>
            <Col xs={24}>
              <AppText className="sm_title">Thông tin cơ bản</AppText>
            </Col>
            <Col xs={24} md={8} xl={6}>
              <AppFormItem
                name="inventoryWarehouse"
                required={true}
                label={frl('common.warehouse')}
                rules={[{ required: true, message: fsrm('common.warehouse') }]}
              >
                <AppSelectLoadMore
                  defaultValue={warehouseDefault}
                  disabled={info.type === ActionType.EDIT}
                  searchParams={warehouseSearchParams}
                  onGetOptions={onSearchInventoryWarehouse}
                  placeholder={
                    messages['common.inventoryWarehouseHint'] as string
                  }
                  onChange={(_, options) => {
                    form.setFieldsValue({
                      productCode: null,
                      name: null,
                      description: null,
                      price: null,
                    });
                    setPriceDisabled(false);
                    setLabelChecked(false);
                    handleRenderFormItem(options);
                  }}
                />
              </AppFormItem>
            </Col>
            <Col xs={24} md={8} xl={6}>
              <AppFormItem
                name="productCode"
                label={frl('common.productCode')}
                rules={[
                  {
                    required: true,
                    message: frm('common.productCode'),
                  },
                  {
                    validator: (_, v) => Validators.Emoji(v),
                    message: `Mã sản phẩm không được chứa ký tự emoji`,
                  },
                  {
                    validator: (_, v) => Validators.SpecialCharacter(v),
                    message: `Mã sản phẩm chỉ được chứa chữ cái, chữ số, dấu "." , "-" và "_".`,
                  },
                  {
                    validator: productCodeValidator,
                    warningOnly: true,
                    message: (
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: 4,
                          marginTop: 8,
                        }}
                      >
                        <span
                          style={{
                            color: '#5E6368',
                            fontSize: '13px',
                            lineHeight: '16px',
                          }}
                        >
                          Mã sản phẩm đã tồn tại{' '}
                          <a
                            style={{
                              textDecoration: 'underline',
                              color: '#215DC4',
                            }}
                            onClick={handleOpenDuplicateRealEstateDrawer}
                          >
                            Xem chi tiết
                          </a>
                        </span>
                      </div>
                    ),
                  },
                ]}
                required
                normalize={(value) => value.trimStart()}
              >
                <AppInput
                  type="text"
                  placeholder={messages['common.productCodeHint'] as string}
                  maxLength={10}
                  // onChange={handleChangeProductCode}
                />
              </AppFormItem>
            </Col>
            <Col xs={24} md={8} xl={6}>
              <AppFormItem
                name="name"
                label={messages['common.realEstateName'] as string}
                required
                normalize={(value) => value.trimStart()}
              >
                <AppInput
                  type="text"
                  placeholder={messages['common.inventoryNameHint'] as string}
                  maxLength={255}
                />
              </AppFormItem>
            </Col>

            <Col xs={24} md={8} xl={6}>
              <AppFormItem
                name="price"
                fullWidth={true}
                label={
                  <Row justify={'space-between'} style={{ width: '100%' }}>
                    <Col>{frl('common.price')}</Col>
                    <Col>
                      <AppCheckbox
                        value={labelChecked}
                        onChange={handleChangeLabelCheckBox}
                        checked={labelChecked}
                      >
                        Liên hệ
                      </AppCheckbox>
                    </Col>
                  </Row>
                }
                rules={[
                  {
                    required: true,
                    message: frm('common.price'),
                  },
                ]}
                required
              >
                <AppInputNumber
                  numberType={NumberType.DECIMAL}
                  placeholder={messages['common.priceHint'] as string}
                  disabled={priceDisabled}
                  min={1}
                  max={9999999999999999}
                />
              </AppFormItem>
            </Col>
            <Col xs={24}>
              <AppFormItem
                name="description"
                label={messages['common.description'] as string}
                rules={[
                  {
                    validator: (_, value) => {
                      if (value) {
                        // Tính thêm các ký tự xuống dòng nên bỏ 99000, sau sẽ nâng lên 100000
                        return Validators.MaxValueHTML(value, 99900);
                      }
                    },
                    message: messages[
                      'validator.descriptionMaxLength'
                    ] as string,
                  },
                ]}
              >
                <EditorV2
                  data={editorValue}
                  setData={setEditorValue}
                  uploadType={AttachmentType.FILE_INVENTORY_EDITOR}
                  handleChangeEditor={handleChangeEditor}
                  onUploadingImage={handleUpload}
                  placeholder={
                    messages['common.inventoryDescriptionHint'] as string
                  }
                />
              </AppFormItem>
            </Col>
          </Row>
        </AppCard>
        {renderLoading && <Skeleton active paragraph={{ rows: 5 }} />}
        <AppCard
          hidden={propertyList?.length == 0 || renderLoading}
          styles={{ body: { padding: 12 } }}
        >
          <Row gutter={[10, 8]}>
            <Col xs={24}>
              <AppText strong>Thông tin bổ sung</AppText>
            </Col>
            <RenderAtorms
              form={form}
              dataSource={propertyList}
              districtOptions={districtOptions}
              wardOptions={wardOptions}
              handleFieldsChange={handleFieldsChange}
            />
          </Row>
        </AppCard>
      </AppForm>
    </div>
  );
};

export default memo(Step1);
