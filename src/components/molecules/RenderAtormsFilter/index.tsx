import { memo } from 'react';
import { Col, Flex } from 'antd';
import { FormInstance } from 'antd/lib';

import { getOptionsByValues } from 'utils/ObjectHelper';
import { OptionValuesProps, SelectOptionProps } from 'types/object';
import AppInput from 'components/atoms/AppInput';
import AppAsyncSelect from 'components/atoms/AppAsyncSelect';
import AppSelect from 'components/atoms/AppSelect';
import AppInputNumber from 'components/atoms/AppInputNumber';
import AppInputMap from 'components/atoms/AppInputMap';
import AppFormItem from 'components/atoms/AppFormItem';
import AppRangePicker from 'components/atoms/AppRangePicker';
import AppText from 'components/atoms/AppText';

type PropsTypes = {
  form?: FormInstance;
  dataSource: Array<any>;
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

const RenderAtormsFilter = (props: PropsTypes) => {
  const { form, dataSource, responsiveCol, handleFieldsChange } = props;

  const renderItem = (item: any) => {
    const type = item.configDataType.id;
    switch (type) {
      case TYPE_COMPONENT.INPUT_STR:
        return (
          <AppFormItem name={item.code} label={item?.name} key={item.code}>
            <AppInput
              type="text"
              placeholder={`Nhập ${item.name ? item.name.toLowerCase() : ''}`}
              maxLength={item.maxLength ? item.maxLength : undefined}
              minLength={item.minLength ? item.minLength : undefined}
            />
          </AppFormItem>
        );
      case TYPE_COMPONENT.SELECT:
        return (
          <AppFormItem name={item.code} label={item?.name} key={item.code}>
            <AppAsyncSelect
              allowClear
              mode={'multiple'}
              id={item?.configPickList ? item?.configPickList?.code : null}
              placeholder={`Chọn ${item.name ? item.name.toLowerCase() : ''}`}
              maxTagCount={'responsive'}
            />
          </AppFormItem>
        );
      case TYPE_COMPONENT.INPUT_NUM:
        const code = item.code;
        const itemValue = form.getFieldValue(code) || [];
        const minValue = itemValue[0];
        const maxValue = itemValue[1];
        return (
          <>
            <AppFormItem
              name={item.code}
              label={item?.name}
              key={item.code}
              hidden
            />
            <AppText strong>{item?.name}</AppText>
            <Flex
              style={{ width: '100%', marginTop: 8 }}
              justify="space-between"
              align="center"
              gap={8}
            >
              <AppInputNumber
                defaultValue={minValue}
                placeholder="Từ"
                style={{ width: '100%' }}
                onChange={(value) => {
                  const currentValues = form.getFieldValue(code) || [];
                  const newValue = [
                    value ? Number(value) : '',
                    currentValues[1] ? Number(currentValues[1]) : '',
                  ];
                  form.setFieldValue(code, newValue);
                }}
              />
              {' - '}
              <AppInputNumber
                defaultValue={maxValue}
                placeholder="Đến"
                style={{ width: '100%' }}
                onChange={(value) => {
                  const currentValues = form.getFieldValue(code) || [];
                  const newValue = [
                    currentValues[0] ? Number(currentValues[0]) : '',
                    value ? Number(value) : '',
                  ];
                  form.setFieldsValue({
                    [code]: newValue,
                  });
                }}
              />
            </Flex>
          </>
        );
      case TYPE_COMPONENT.DATE:
        return (
          <AppFormItem key={item.code} name={item.code} label={item?.name}>
            <AppRangePicker
              autoFocus={false}
              style={{ width: '100%', zIndex: 999 }}
              placeholder={['dd/mm/yyyy', 'dd/mm/yyyy']}
              getPopupContainer={(triggerNode) => document.body}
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
          <AppFormItem name={item.code} label={item?.name} key={item.code}>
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
          <AppFormItem name={item.code} label={item?.name} key={item.code}>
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

export default memo(RenderAtormsFilter); // RenderAtorms
