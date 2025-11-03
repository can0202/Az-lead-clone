import React, { useState } from 'react';
import { Checkbox, Form, Row, Col, Space } from 'antd';
import { FormInstance } from 'antd/lib';

import RenderAtormsFilter from 'components/molecules/RenderAtormsFilter';

import AppSelect from '../AppSelect';
import NotFoundSelect from '../NotFoundSelect';

type PropsTypes = {
  disabled: boolean;
  form: FormInstance;
  options: Array<any>;
  selectedItems: Array<any>;
  setSelectedItems: React.Dispatch<React.SetStateAction<Array<any>>>;
};

const SelectWithCheckbox = (props: PropsTypes) => {
  const {
    form,
    options,
    selectedItems,
    setSelectedItems,
    disabled = false,
  } = props;

  const [filteredOptions, setFilteredOptions] = useState(options);

  // Cập nhật selectedItems theo object { label, value }
  const handleSelectChange = (values: string[]) => {
    const selectedObjects = options.filter((option) =>
      values.includes(option.value),
    );
    setSelectedItems(selectedObjects);
    form.setFieldsValue({ selectedItems: selectedObjects });
  };

  // Hàm loại bỏ dấu tiếng Việt
  const removeVietnameseTones = (str: string) => {
    return str
      .normalize('NFD') // Tách dấu khỏi ký tự
      .replace(/[\u0300-\u036f]/g, '') // Xóa dấu
      .replace(/đ/g, 'd') // Chuyển đ -> d
      .replace(/Đ/g, 'D'); // Chuyển Đ -> D
  };

  // Xử lý tìm kiếm và lọc options (hỗ trợ tiếng Việt)
  const handleSearch = (searchText: string) => {
    const normalizedSearch = removeVietnameseTones(searchText.toLowerCase());

    const newOptions = options.filter((option) => {
      const normalizedLabel = removeVietnameseTones(option.label.toLowerCase());
      return normalizedLabel.includes(normalizedSearch);
    });

    setFilteredOptions(newOptions);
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
        {filteredOptions?.length === 0 ? (
          <NotFoundSelect />
        ) : (
          filteredOptions?.map((option) => (
            <Checkbox
              key={option.value}
              checked={selectedItems.some(
                (item) => item.value === option.value,
              )}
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
          ))
        )}
      </Space>
    </div>
  );

  return (
    <Form layout="vertical" form={form}>
      <Row gutter={[0, 12]}>
        <Col xs={24}>
          <Form.Item name="selectedItems">
            <AppSelect
              disabled={disabled}
              mode="multiple"
              value={selectedItems.map((item) => item.value)}
              placeholder="Chọn điều kiện"
              dropdownRender={dropdownRender}
              options={options}
              onChange={handleSelectChange}
              onSearch={handleSearch} // Thêm sự kiện onSearch
              onDropdownVisibleChange={(e) => {
                if (!e) setFilteredOptions(options);
              }}
              filterOption={false}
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
    </Form>
  );
};

export default SelectWithCheckbox;
