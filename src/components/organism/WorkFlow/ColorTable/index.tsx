import React, { useState } from 'react';
import { Table, ColorPicker } from 'antd';

const ColorTable = () => {
  // Initial data
  const initialData = [
    { key: '1', name: 'Item 1', color: '#ff0000' },
    { key: '2', name: 'Item 2', color: '#00ff00' },
    { key: '3', name: 'Item 3', color: '#0000ff' },
  ];

  const [dataSource, setDataSource] = useState(initialData);

  // Function to handle color change
  const handleColorChange = (key, color) => {
    const newData = dataSource.map((item) => {
      if (item.key === key) {
        return { ...item, color: color.hex };
      }
      return item;
    });
    setDataSource(newData);
  };

  const columns = [
    {
      title: 'Name',
      dataIndex: 'name',
      key: 'name',
    },
    {
      title: 'Color',
      dataIndex: 'color',
      key: 'color',
      render: (text, record) => (
        <ColorPicker
          value={record.color}
          onChange={(color) => handleColorChange(record.key, color)}
        />
      ),
    },
  ];

  return <Table dataSource={dataSource} columns={columns} />;
};

export default ColorTable;
