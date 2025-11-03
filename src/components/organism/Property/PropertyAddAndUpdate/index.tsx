import { Col, Row, Skeleton } from 'antd';
import { FormInstance } from 'antd/lib';
import { useEffect, useState } from 'react';
import { useIntl } from 'react-intl';
import { useDispatch } from 'react-redux';

import useFormMessage from '@crema/utility/hooks/useFormMessage';
import AppForm from 'components/atoms/AppForm';
import AppFormItem from 'components/atoms/AppFormItem';
import AppInput from 'components/atoms/AppInput';
import AppSelect from 'components/atoms/AppSelect';
import AppTextArea from 'components/atoms/AppTextArea';
import DataType from 'components/molecules/DataType';
import { onGetDataTypes } from 'redux/actions/Categories';
import { onGetPropertyDetailByCode } from 'redux/actions/Property';
import { ActionType, PropertyType } from 'shared/constants/AppVariables';
import Validators from 'shared/validators';
import AppLoader from '@crema/components/AppLoader';
import { checkValidateForm } from 'utils/FormUtils';
import { AppModalProps } from 'components/molecules/AppModalV3';
type PropsTypes = {
  form: FormInstance;
  popForm: FormInstance;
  info: any;
  handleChangeModalProps: (values: AppModalProps) => void;
};
const PropertyAddAndUpdate = (props: PropsTypes) => {
  const { form, popForm, info, handleChangeModalProps } = props;
  const { type } = info;
  const dispatch = useDispatch();
  const { messages } = useIntl();
  const {
    formatRequiredLabelId: frl,
    formatRequiredMessageId: frm,
    formatSelectRequiredMessageId: fsrm,
  } = useFormMessage();

  const [loading, setLoading] = useState<boolean>(false);
  const [currentType, setCurrentType] = useState<string>('');
  const [pickListCode, setPickListCode] = useState('');
  const [dataTypeOptions, setDataTypeOptions] = useState<
    Array<{
      label: string;
      value: string;
    }>
  >([]);
  const fetchPropertyDetails = async (propertyCode: string) => {
    if (!propertyCode) return;
    setLoading(true);
    const res: any = await dispatch(onGetPropertyDetailByCode(propertyCode));
    const {
      name = '',
      description = '',
      configDataType = {},
      minLength,
      maxLength,
      isRequired = false,
      isNotDuplicate = false,
      configPickList = {},
      isMultiChoice = null,
      minValue,
      maxValue,
      isInteger = false,
    } = res;
    form.setFieldsValue({
      name,
      description,
      configDataType: configDataType.code,
    });
    setCurrentType(configDataType.code);
    switch (configDataType.code) {
      case PropertyType.TYPE_STR:
        popForm.setFieldsValue({
          minLength,
          maxLength,
          isRequired,
          isNotDuplicate,
        });
        break;
      case PropertyType.TYPE_LIST:
        popForm.setFieldsValue({
          configPickList: configPickList.code,
          isMultiChoice,
          isRequired,
        });
        setPickListCode(configPickList.code);
        break;
      case PropertyType.TYPE_LIST_CUSTOM:
        popForm.setFieldsValue({
          configPickList: configPickList.code,
          isMultiChoice,
          isRequired,
        });
        setPickListCode(configPickList.code);
        break;
      case PropertyType.TYPE_DATE:
        popForm.setFieldsValue({
          isRequired,
        });
        break;
      case PropertyType.TYPE_NUM:
        popForm.setFieldsValue({
          isRequired,
          minValue,
          maxValue,
          isInteger,
        });
        break;
    }
    setLoading(false);
  };

  const handleChangeDataType = (type: string): void => {
    setCurrentType(type);
    popForm.resetFields();
  };

  useEffect(() => {
    const propertyCode = info?.record?.code;
    fetchPropertyDetails(propertyCode);
  }, [info]);

  useEffect(() => {
    const fetchDataTypeOptions = async () => {
      const res: Array<any> = (await onGetDataTypes()) ?? [];
      const dataTypeOptions: Array<any> = [];
      res?.map((item: any) => {
        dataTypeOptions.push({
          label: item?.name,
          value: item?.code,
        });
      });
      setDataTypeOptions(dataTypeOptions);
    };
    fetchDataTypeOptions();
  }, []);

  const handleGetOptionalFields = (type) => {
    const optionalFields = {
      [PropertyType.TYPE_STR]: ['isRequired', 'isNotDuplicate', 'minLength'],
      [PropertyType.TYPE_LIST]: ['isMultiChoice', 'isRequired'],
      [PropertyType.TYPE_NUM]: ['isInteger', 'isRequired', 'minLength'],
      [PropertyType.TYPE_DATE]: ['isRequired'],
    };
    return optionalFields[type] || [];
  };

  const handleFieldsChange = (): void => {
    const optionalFields = ['description'];
    const isValid = checkValidateForm(form, optionalFields);
    if (!isValid) {
      handleChangeModalProps({
        disabled: true,
      });
      return;
    }
    const popOptionalFields = handleGetOptionalFields(currentType);
    const popIsValid = checkValidateForm(popForm, popOptionalFields);
    if (!popIsValid && popOptionalFields.length > 0) {
      handleChangeModalProps({
        disabled: true,
      });
      return;
    }
    handleChangeModalProps({
      disabled: false,
    });
  };

  if (loading) return <AppLoader />;
  return (
    <>
      <Row gutter={[16, 16]} hidden={loading}>
        <Col xs={24}>
          <AppForm
            form={form}
            onFieldsChange={handleFieldsChange}
            preserve={false}
          >
            <Row gutter={[16, 24]}>
              <Col xs={24} md={12}>
                <AppFormItem
                  name={'name'}
                  label={frl('common.propertyName')}
                  rules={[
                    {
                      required: true,
                      message: frm('common.propertyName'),
                    },
                    {
                      validator: (_, v) => {
                        return Validators.Emoji(v);
                      },
                      message: 'Tên thuộc tính không được chứa ký tự đặc biệt',
                    },
                  ]}
                  normalize={(value) => value.trimStart()}
                >
                  <AppInput
                    type="text"
                    placeholder={messages['common.propertyNameHint'] as string}
                    disabled={type === ActionType.VIEW}
                    maxLength={255}
                  />
                </AppFormItem>
              </Col>
              <Col xs={24} md={12}>
                <AppFormItem
                  name={'configDataType'}
                  label={frl('common.dataType')}
                  rules={[
                    {
                      required: true,
                      message: fsrm('common.dataType'),
                    },
                  ]}
                >
                  <AppSelect
                    options={dataTypeOptions}
                    onChange={handleChangeDataType}
                    placeholder={messages['common.dataTypeHint'] as string}
                    disabled={type === ActionType.VIEW}
                  />
                </AppFormItem>
              </Col>
              <Col xs={24}>
                <AppFormItem
                  name={'description'}
                  label={messages['common.description'] as string}
                >
                  <AppTextArea
                    rows={5}
                    placeholder={messages['common.descriptionHint'] as string}
                    disabled={type === ActionType.VIEW}
                  />
                </AppFormItem>
              </Col>
            </Row>
          </AppForm>
        </Col>
        <Col xs={24}>
          <AppForm form={popForm} onFieldsChange={handleFieldsChange}>
            <DataType
              configDataType={currentType}
              disabled={type === ActionType.VIEW}
              pickListCode={pickListCode}
              setPickListCode={setPickListCode}
            />
          </AppForm>
        </Col>
      </Row>
    </>
  );
};

export default PropertyAddAndUpdate;
