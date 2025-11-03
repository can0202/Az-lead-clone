import { memo } from 'react';
import { debounce } from 'lodash';
import { useIntl } from 'react-intl';
import { Col, FormInstance, Row } from 'antd';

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
import EditorV2 from 'components/atoms/EditorV2';
import AppLoader from '@crema/components/AppLoader';

import useStep1 from './useStep1';

type PropsTypes = {
  info: any;
  form: FormInstance;
  setDisabled: (value: boolean) => void;
  handleSetFormData: (dataItems: Array<{ key: string; value: any }>) => void;
  setLoading: (value: boolean) => void;
};
const Step1 = (props: PropsTypes) => {
  const { info, form, setDisabled, handleSetFormData, setLoading } = props;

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
    drawerOpen,
    setDrawerOpen,
    drawerProps,
    handleOpenDuplicateRealEstateDrawer,
    productCodeValidator,
  } = useStep1(info, form, setDisabled, handleSetFormData);
  const { messages } = useIntl();
  const {
    formatRequiredLabelId: frl,
    formatRequiredMessageId: frm,
    formatSelectRequiredMessageId: fsrm,
  } = useFormMessage();

  const handleChangeEditor = debounce((value: any) => {
    form.setFieldValue('description', value);
    form.validateFields(['description']);
    const data = {
      key: 'description',
      value: value,
    };
    handleSetFormData([data]);
  }, 200);

  if (loading || renderLoading) return <AppLoader />;

  return (
    <AppForm form={form} onFieldsChange={handleFieldsChange}>
      <AppDrawer
        {...drawerProps}
        destroyOnClose
        drawerOpen={drawerOpen}
        setDrawerOpen={setDrawerOpen}
      />
      <Row gutter={[10, 8]} hidden={loading || renderLoading}>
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
                      Mã sản phẩm đã tồn tại.{' '}
                      <a
                        style={{
                          textDecoration: 'underline',
                          color: '#316585',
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
              disabled={info.type === ActionType.VIEW}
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
              disabled={info.type === ActionType.VIEW}
              maxLength={255}
            />
          </AppFormItem>
        </Col>
        <Col xs={24} md={8} xl={6}>
          <AppFormItem
            name="inventoryWarehouse"
            required={true}
            label={frl('common.warehouse')}
            rules={[{ required: true, message: frl('common.warehouse') }]}
          >
            <AppInput
              type="text"
              disabled
              placeholder={messages['common.inventoryWarehouseHint'] as string}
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
              disabled={info.type === ActionType.VIEW || priceDisabled}
              min={1}
              max={9999999999999999}
            />
          </AppFormItem>
        </Col>
        <RenderAtorms
          form={form}
          dataSource={propertyList}
          districtOptions={districtOptions}
          wardOptions={wardOptions}
          handleFieldsChange={handleFieldsChange}
        />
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
                message: messages['validator.descriptionMaxLength'] as string,
              },
            ]}
          >
            <EditorV2
              data={editorValue}
              setData={setEditorValue}
              uploadType={AttachmentType.FILE_INVENTORY_EDITOR}
              handleChangeEditor={handleChangeEditor}
              onUploadingImage={setLoading}
              placeholder={
                messages['common.inventoryDescriptionHint'] as string
              }
            />
          </AppFormItem>
          {/* {!editorValue && <>Trường này không được bỏ trống</>} */}
        </Col>
      </Row>
    </AppForm>
  );
};

export default memo(Step1);
