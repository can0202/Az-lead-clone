import { ColorPicker } from 'antd';
import React from 'react';
import { useIntl } from 'react-intl';

import AppControlAction from 'components/atoms/AppControlAction';
import AppTable from 'components/atoms/AppTable';
import { EditableCell, EditableRow } from 'components/molecules/EditableTable';
import AppDndContext from 'components/molecules/AppDndContext';
import AppTypo from 'components/atoms/AppTypo';
import AppButton from 'components/atoms/AppButton';
import IntlMessages from '@crema/utility/IntlMessages';
import useViewportHeight from 'hook/useViewportHeight';
import useResize from 'hook/useResize';

type PropsTypes = {
  isInUse: boolean;
  workflowDetail: any;
  dataSource: any;
  setDataSource: (dataSource: any) => void;
  handleAdd: () => void;
};
const ColorPickerTable = (props: PropsTypes) => {
  const { isInUse, workflowDetail, dataSource, setDataSource, handleAdd } =
    props;
  const { messages } = useIntl();
  const viewPort = useViewportHeight();
  const isMobile = useResize(767);
  const handleColorChange = (key, color) => {
    const newData = dataSource.map((item) => {
      if (item.key == key) {
        return { ...item, color: color.toHexString() };
      }
      return item;
    });
    setDataSource(newData);
  };

  const handleSave = (row: any) => {
    const newData = [...dataSource];
    const index = newData.findIndex((item) => row.key === item.key);
    const item = newData[index];
    newData.splice(index, 1, {
      ...item,
      ...row,
    });
    setDataSource(newData);
  };

  const hanleDelete = (key: React.Key) => {
    const newData: Array<any> = dataSource?.filter((item) => item.key !== key);
    const newDataSource = newData?.map((item, idx) => ({
      ...item,
      index: idx + 1,
    }));
    setDataSource(newDataSource);
  };
  const action = {
    title: 'Thao tác',
    dataIndex: 'action',
    width: 100,
    align: 'center',
    render: (_, record) =>
      dataSource?.length >= 1 ? (
        <span
          onClick={() => hanleDelete(record.key)}
          style={{ cursor: 'pointer' }}
        >
          <AppControlAction variant="delete" />
        </span>
      ) : null,
  };

  const defaultColumns: Array<any> = [
    {
      title: 'STT',
      dataIndex: 'index',
      key: 'sort',
      width: 80,
      align: 'center',
    },
    {
      title: 'Tên',
      dataIndex: 'value',
      width: 200,
      editable: true,
    },
    {
      title: 'Màu sắc',
      dataIndex: 'color',
      width: 100,
      align: 'center',
      render: (_, record) => {
        const colorValue = record?.color || undefined;
        return (
          <ColorPicker
            value={colorValue}
            format="hex"
            disabledAlpha
            onChangeComplete={(color) => {
              handleColorChange(record.key, color);
            }}
          />
        );
      },
    },
  ];
  if (workflowDetail?.usedStatus?.code !== '2') {
    defaultColumns.push(action);
  }

  const components = {
    body: {
      row: EditableRow,
      cell: EditableCell,
    },
  };
  const columns: any = defaultColumns.map((col) => {
    if (!col.editable) {
      return col;
    }
    return {
      ...col,
      onCell: (record) => ({
        record,
        editable: col.editable,
        dataIndex: col.dataIndex,
        title: col.title,
        handleSave: handleSave,
      }),
    };
  });

  return (
    <AppDndContext dataSource={dataSource} setDataSource={setDataSource}>
      <AppTable
        style={{ marginTop: 0 }}
        total={dataSource?.length}
        dataSource={dataSource}
        columns={columns}
        components={components}
        pagination={false}
        isPagination={false}
        scroll={{ x: 500, y: isMobile ? '240px' : `${viewPort - 300}px` }}
        isFullScreen={false}
        showResult={false}
        leftToolbarAppend={
          <AppTypo variant="p-md-med">
            {messages['common.stageInformation'] as string}
          </AppTypo>
        }
        rightToolbarAppend={
          !isInUse && (
            <AppButton
              type="primary"
              onClick={handleAdd}
              style={{ width: 'auto' }}
            >
              <IntlMessages id="common.add" />
            </AppButton>
          )
        }
      />
    </AppDndContext>
  );
};
export default ColorPickerTable;
