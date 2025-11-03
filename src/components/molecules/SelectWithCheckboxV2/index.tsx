import React, { useEffect, useState } from 'react';
import { Checkbox, Form, Row, Col, Space, Button } from 'antd';
import dayjs from 'dayjs';
import { useDispatch } from 'react-redux';

import RenderAtormsFilter, {
  TYPE_COMPONENT,
} from 'components/molecules/RenderAtormsFilter';
import { dateTimeFormat } from 'shared/constants/AppConst';
import AppSelect from 'components/atoms/AppSelect';
import { onGetFormDetail } from 'redux/actions/Form';
import AppButton from 'components/atoms/AppButton';

export const LOCAL_STORAGE_OPTIONS = 'advance_filter_options';
export const LOCAL_STORAGE_SELECTED_ITEMS = 'advance_filter_selected_items';
const SelectWithCheckboxV2 = ({ formCode }: { formCode: string }) => {
  const [form] = Form.useForm();
  const dispatch = useDispatch();
  const [options, setOptions] = useState<any[]>([]);
  const [selectedItems, setSelectedItems] = useState<any[]>([]);
  // Cập nhật selectedItems theo object { label, value }
  const handleSelectChange = (values: string[]) => {
    const selectedObjects = options.filter((option) =>
      values.includes(option.value),
    );
    setSelectedItems(selectedObjects);
    form.setFieldsValue({ selectedItems: selectedObjects });
  };

  // Render dropdown với Checkbox
  const dropdownRender = () => (
    <div>
      <Space
        direction="vertical"
        style={{
          width: '100%',
          padding: '8px 0',
          maxHeight: '200px',
          overflow: 'auto',
        }}
      >
        {options.map((option) => (
          <Checkbox
            key={option.value}
            checked={selectedItems.some((item) => item.value === option.value)}
            onChange={(e) => {
              const newSelected = e.target.checked
                ? [...selectedItems, option]
                : selectedItems.filter((item) => item.value !== option.value);
              setSelectedItems(newSelected);
              form.setFieldsValue({ selectedItems: newSelected });
            }}
          >
            {option.label}
          </Checkbox>
        ))}
      </Space>
    </div>
  );

  useEffect(() => {
    if (formCode) {
      fetchAdvanceOptions(formCode);
    }
  }, [formCode]);

  const fetchAdvanceOptions = async (formCode: string) => {
    try {
      const cachedOptions = localStorage.getItem(LOCAL_STORAGE_OPTIONS);
      const {
        formCode: savedFormCode = '',
        configProperties: savedConfigProperties = [],
      } = cachedOptions
        ? (JSON.parse(cachedOptions) as {
            formCode?: string;
            configProperties?: any[];
          })
        : {};

      if (
        cachedOptions &&
        savedFormCode === formCode &&
        savedConfigProperties?.length > 0
      ) {
        setOptions(savedConfigProperties);
        return;
      } else {
        form.resetFields();
        setSelectedItems([]);
        localStorage.removeItem(LOCAL_STORAGE_SELECTED_ITEMS);
      }
      const res: any = await dispatch(onGetFormDetail(formCode, false, true));
      const configProperties =
        res?.configProperties?.map((item: any) => ({
          ...item,
          label: item.name,
          value: item.code,
        })) || [];
      setOptions(configProperties);
      const localStorageOptions = {
        formCode: formCode,
        configProperties: configProperties,
      };
      localStorage.setItem(
        LOCAL_STORAGE_OPTIONS,
        JSON.stringify(localStorageOptions),
      );
    } catch (error) {
      console.error('Failed to fetch options:', error);
    }
  };

  const saveToLocalStorage = (values: Record<string, any>) => {
    const storageData = {
      selectedItems: selectedItems.map((item) => item.value),
      formValues: values,
    };
    localStorage.setItem(
      LOCAL_STORAGE_SELECTED_ITEMS,
      JSON.stringify(storageData),
    );
  };

  const loadFromLocalStorage = () => {
    const storedData = localStorage.getItem(LOCAL_STORAGE_SELECTED_ITEMS);
    if (storedData) {
      const { selectedItems: savedItems, formValues } = JSON.parse(storedData);

      // Chuyển đổi giá trị phù hợp
      const restoredValues = Object.keys(formValues).reduce(
        (acc, key) => {
          const value = formValues[key];

          // Nếu là ngày, chuyển thành dayjs
          if (
            Array.isArray(value) &&
            value.length === 2 &&
            dayjs(value[0], dateTimeFormat[0], true).isValid()
          ) {
            acc[key] = [
              dayjs(value[0], dateTimeFormat[0]),
              dayjs(value[1], dateTimeFormat[0]),
            ];
          }
          // Nếu là RANGE_NUMBER, giữ nguyên mảng [min, max]
          else if (
            Array.isArray(value) &&
            value.length === 2 &&
            typeof value[0] === 'number'
          ) {
            acc[key] = value;
          } else {
            acc[key] = value;
          }
          return acc;
        },
        {} as Record<string, any>,
      );

      form.setFieldsValue({
        selectedItems: savedItems,
        ...restoredValues,
      });

      const restoredItems = options?.filter((item) =>
        savedItems.includes(item.value),
      );
      setSelectedItems(restoredItems);
    }
  };

  const handleGetData = () => {
    form.validateFields().then((values) => {
      const formData = selectedItems.reduce(
        (acc, item) => {
          console.log('values', values);
          const value = values[item.value];
          const type = item?.configDataType?.id;

          switch (type) {
            case TYPE_COMPONENT.INPUT_STR:
              acc[item.value] = value || '';
              break;
            case TYPE_COMPONENT.SELECT:
              acc[item.value] = value;
              break;
            case TYPE_COMPONENT.DATE:
              acc[item.value] = value
                ? [
                    value[0].format(dateTimeFormat[0]),
                    value[1].format(dateTimeFormat[0]),
                  ]
                : [];
              break;
            case TYPE_COMPONENT.INPUT_NUM:
              acc[item.value] = value;
              break;
            default:
              acc[item.value] = value;
          }
          return acc;
        },
        {} as Record<string, any>,
      );

      console.log('Form Data:', formData);
      saveToLocalStorage(formData);
    });
  };

  useEffect(() => {
    if (options.length > 0) {
      loadFromLocalStorage(); // Khôi phục dữ liệu khi options có
    }
  }, [options]);

  return (
    <Form layout="vertical" form={form} initialValues={{ selectedItems: [] }}>
      <Row gutter={[0, 12]}>
        <Col xs={24}>
          <Form.Item name="selectedItems">
            <AppSelect
              mode="multiple"
              value={selectedItems.map((item) => item.value)}
              placeholder="Chọn điều kiện"
              dropdownRender={dropdownRender}
              options={options}
              onChange={handleSelectChange}
            />
          </Form.Item>
        </Col>
        <RenderAtormsFilter
          form={form}
          dataSource={selectedItems}
          responsiveCol={{
            xl: 24,
            xs: 24,
            md: 24,
            lg: 24,
          }}
        />
      </Row>
      <AppButton
        type="primary"
        onClick={handleGetData}
        style={{ width: '100%', marginTop: '12px' }}
      >
        Get Data
      </AppButton>
    </Form>
  );
};

export default SelectWithCheckboxV2;
