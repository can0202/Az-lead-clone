import { Checkbox } from 'antd';
import { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';

const useStep4 = (
  current: number,
  tblLabels: Array<any>,
  tblEntries: Array<any>,
  dataSource: Array<any>,
  setDataSource: (dataSource: Array<any>) => void,
) => {
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(true);
  const [columns, setColumns] = useState<Array<any>>([]);

  useEffect(() => {
    if (current != 3) return;
    setLoading(true);
    const columns: Array<any> = [
      {
        title: 'STT',
        dataIndex: 'index',
        textAlign: 'center',
        width: 40,
        render: (_: any, record: any) => {
          return <div>{record.index}</div>;
        },
      },
      {
        title: 'Trường thông tin',
        dataIndex: 'category',
        textAlign: 'center',
        width: 100,
        render: (_: any, record: any) => {
          return <div>{record.category}</div>;
        },
      },
    ];
    const data: Array<any> = [];
    const tblEntriesValues: Array<any> = [];

    tblEntries?.map((item: any, index: number) => {
      columns?.push({
        title: `Chi tiết ${index + 1}` as string,
        dataIndex: `${index}`,
        textAlign: 'center',
        editable: true,
        ellipsis: {
          showTitle: false,
        },
        render: (_: any, record: any) => {
          return (
            <>
              <Checkbox checked={record[`${index}`]?.checked ? true : false}>
                {record[`${index}`]?.label ?? ''}
              </Checkbox>
            </>
          );
        },
        width: 150,
      });
      const tblEntriesItem: any = [];
      Object.keys(item).map((key: any, idx: number) => {
        tblEntriesItem.push({
          key: key,
          label: item[key] ?? '',
          value: key,
        });
      });
      tblEntriesValues.push(tblEntriesItem);
    });
    tblLabels?.map((item: any, index: number) => {
      const labelCode = item?.code;
      let dataObjects: any = {
        index: index,
        key: index,
        category: item?.name ?? '',
        propertyCode: item?.code ?? '',
      };

      tblEntriesValues?.map((tblEntry: Array<any>, tblEntryIndex: number) => {
        tblEntry.map((tblEntryItem: any) => {
          if (labelCode === tblEntryItem?.key) {
            dataObjects = {
              ...dataObjects,
              [tblEntryIndex]: {
                label: tblEntryItem?.label ?? '',
                value: tblEntryItem?.value ?? '',
                checked: false,
              },
            };
          }
        });
      });
      data.push(dataObjects);
    });
    setColumns(columns);
    setDataSource(data);
    setLoading(false);
  }, [current]);

  const handleSave = (row: any, checked: boolean, dataIndex: number) => {
    const selectedRow = row[`${dataIndex}`];
    selectedRow[`${dataIndex}`].checked = checked;
    const newData = [...dataSource];
    const index = newData.findIndex((item) => row.key === item.key);
    const item = newData[index];
    newData.splice(index, 1, {
      ...item,
      [Number(dataIndex)]: {
        ...selectedRow[`${dataIndex}`],
      },
    });
    setDataSource(newData);
  };

  return { loading, columns, handleSave };
};
export default useStep4;
