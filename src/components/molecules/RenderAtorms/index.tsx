import { memo } from 'react';
import { Col } from 'antd';
import { FormInstance } from 'antd/lib';

import { dateTimeFormat } from 'shared/constants/AppConst';
import { getOptionsByValues } from 'utils/ObjectHelper';
import { OptionValuesProps, SelectOptionProps } from 'types/object';
import AppInput from 'components/atoms/AppInput';
import AppAsyncSelect from 'components/atoms/AppAsyncSelect';
import useFormMessage from '@crema/utility/hooks/useFormMessage';
import AppSelect from 'components/atoms/AppSelect';
import AppProvinceSelect from 'components/atoms/AppProvinceSelect';
import AppDatePicker from 'components/atoms/AppDatePicker';
import AppInputNumber, { NumberType } from 'components/atoms/AppInputNumber';
import AppInputMap from 'components/atoms/AppInputMap';
import Validators from 'shared/validators';
import AppFormItem from 'components/atoms/AppFormItem';

type PropsTypes = {
  form?: FormInstance;
  dataSource: Array<any>;
  provinceOptions?: { label: string; value: string }[];
  districtOptions?: { label: string; value: string }[];
  wardOptions?: { label: string; value: string }[];
  responsiveCol?: {
    xs?: number;
    sm?: number;
    md?: number;
    lg?: number;
    xl?: number;
  };
  handleFieldsChange?: (e: any) => void;
};

export enum TYPE_COMPONENT {
  INPUT_STR = 1,
  SELECT = 2,
  INPUT_NUM = 3,
  DATE = 4,
  INPUT_PROVINCE = 5,
  INPUT_DISTRICT = 6,
  INPUT_WARDS = 7,
  SELECT_CUSTOM = 9,
  MAP = 10,
}

const RenderAtorms = (props: PropsTypes) => {
  const {
    form,
    dataSource,
    districtOptions,
    wardOptions,
    responsiveCol,
    handleFieldsChange,
  } = props;

  const {
    formatRequiredLabelId: frl,
    formatRequiredMessageId: frm,
    formatSelectRequiredMessageId: fsrm,
  } = useFormMessage();

  const renderItem = (item: any) => {
    const type = item.configDataType.id;
    switch (type) {
      case TYPE_COMPONENT.INPUT_STR:
        return (
          <AppFormItem
            name={item.code}
            label={item.isRequired ? frl(item.name) : item.name}
            required={item.isRequired}
            key={item.code}
            rules={[
              {
                required: item.isRequired,
                message: frm(item.name),
              },
              {
                validator: (_, value) => {
                  return Validators.MinLength(value, item.minLength ?? 0);
                },
                message: `${item.name}: giá trị hợp lệ từ ${item.minLength ?? 0} đến ${item.maxLength} ký tự.`,
              },
              {
                validator: (_, value) => {
                  return Validators.MaxLength(value, item.maxLength ?? 255);
                },
                message: `${item.name}: giá trị hợp lệ từ ${item.minLength ?? 0} đến ${item.maxLength ?? 255} ký tự.`,
              },
            ]}
          >
            <AppInput
              type="text"
              placeholder={`Nhập ${item.name ? item.name.toLowerCase() : ''}`}
              maxLength={item.maxLength ? item.maxLength : undefined}
              minLength={item.minLength ? item.minLength : undefined}
            />
          </AppFormItem>
        );
      case TYPE_COMPONENT.SELECT:
        const isMultiChoice = item?.isMultiChoice ?? undefined;
        return (
          <AppFormItem
            name={item.code}
            label={item.isRequired ? frl(item.name) : item.name}
            required={item.isRequired}
            rules={[
              {
                required: item.isRequired,
                message: frm(item.name),
              },
            ]}
            key={item.code}
          >
            <AppAsyncSelect
              allowClear
              mode={isMultiChoice ? 'multiple' : undefined}
              id={item?.configPickList ? item?.configPickList?.code : null}
              placeholder={`Chọn ${item.name ? item.name.toLowerCase() : ''}`}
              maxTagCount={isMultiChoice ? 'responsive' : undefined}
            />
          </AppFormItem>
        );
      case TYPE_COMPONENT.INPUT_NUM:
        const isInteger = item?.isInteger;
        return (
          <AppFormItem
            key={item.code}
            name={item.code}
            label={item.isRequired ? frl(item.name) : item.name}
            required={item.isRequired}
            rules={[
              {
                required: item.isRequired,
                message: frm(item.name),
              },
            ]}
          >
            <AppInputNumber
              numberType={isInteger ? NumberType.INTEGER : NumberType.DECIMAL}
              placeholder={`Nhập ${item.name ? item.name.toLowerCase() : ''}`}
              max={Number(item.maxValue || 0)}
              min={Number(item.minValue || 0)}
            />
          </AppFormItem>
        );
      case TYPE_COMPONENT.DATE:
        return (
          <AppFormItem
            key={item.code}
            name={item.code}
            label={item.isRequired ? frl(item.name) : item.name}
            required={item.isRequired}
            rules={[
              {
                required: item.isRequired,
                message: frm(item.name),
              },
            ]}
          >
            <AppDatePicker
              autoFocus={false}
              placeholder={dateTimeFormat[0].toLowerCase()}
              format={dateTimeFormat[0]}
            />
          </AppFormItem>
        );
      case TYPE_COMPONENT.INPUT_PROVINCE:
        return (
          <AppFormItem
            name={item.code}
            label={item.isRequired ? frl(item.name) : item.name}
            required={item.isRequired}
            rules={[{ required: item.isRequired, message: fsrm(item.name) }]}
            key={item.code}
          >
            <AppProvinceSelect
              id={item.code}
              placeholder={`Chọn ${item.name ? item.name.toLowerCase() : ''}`}
            />
          </AppFormItem>
        );
      case TYPE_COMPONENT.INPUT_DISTRICT:
        return (
          <AppFormItem
            name={item.code}
            label={item.isRequired ? frl(item.name) : item.name}
            required={item.isRequired}
            rules={[{ required: item.isRequired, message: fsrm(item.name) }]}
            key={item.code}
          >
            <AppSelect
              id={item.code}
              placeholder={`Chọn ${item.name ? item.name.toLowerCase() : ''}`}
              options={districtOptions}
            />
          </AppFormItem>
        );
      case TYPE_COMPONENT.INPUT_WARDS:
        return (
          <AppFormItem
            name={item.code}
            label={item.isRequired ? frl(item.name) : item.name}
            required={item.isRequired}
            rules={[{ required: item.isRequired, message: fsrm(item.name) }]}
            key={item.code}
          >
            <AppSelect
              id={item.code}
              placeholder={`Chọn ${item.name ? item.name.toLowerCase() : ''}`}
              options={wardOptions}
            />
          </AppFormItem>
        );
      case TYPE_COMPONENT.SELECT_CUSTOM: {
        const isMultiChoice = item?.isMultiChoice ?? undefined;
        const configPickListOptions: Array<OptionValuesProps> =
          item?.configPickList?.configPickListOptions || [];
        const options: Array<SelectOptionProps> = getOptionsByValues(
          configPickListOptions,
        );
        return (
          <AppFormItem
            name={item.code}
            label={item.isRequired ? frl(item.name) : item.name}
            required={item.isRequired}
            rules={[{ required: item.isRequired, message: fsrm(item.name) }]}
            key={item.code}
          >
            <AppSelect
              allowClear
              options={options}
              mode={isMultiChoice ? 'multiple' : undefined}
              id={item?.configPickList ? item?.configPickList?.code : null}
              placeholder={`Chọn ${item.name ? item.name.toLowerCase() : ''}`}
              maxTagCount={isMultiChoice ? 'responsive' : undefined}
            />
          </AppFormItem>
        );
      }
      case TYPE_COMPONENT.MAP:
        return (
          <AppFormItem
            name={item.code}
            label={item.isRequired ? frl(item.name) : item.name}
            required={item.isRequired}
            key={item.code}
            rules={[
              {
                required: item.isRequired,
                message: `${item.name} bắt buộc nhập`,
              },
            ]}
          >
            <AppInputMap
              id={item.code}
              mainForm={form}
              placeholder={`Nhập ${item.name ? item.name.toLowerCase() : ''}. VD: 16.03249, 108.21647`}
              maxLength={item.maxLength ? item.maxLength : undefined}
              minLength={item.minLength ? item.minLength : undefined}
              handleFieldsChange={handleFieldsChange}
            />
          </AppFormItem>
        );
      default:
        return <></>;
    }
  };
  return (
    <>
      {dataSource?.map((item: any, index) => {
        return (
          <Col
            key={index}
            xs={responsiveCol?.xs || 24}
            md={responsiveCol?.md || 8}
            xl={responsiveCol?.xl || 6}
          >
            {renderItem(item)}
          </Col>
        );
      })}
    </>
  );
};

export default memo(RenderAtorms); // RenderAtorms
