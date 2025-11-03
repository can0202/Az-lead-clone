import AppTable from 'components/atoms/AppTable';

type PropsTypes = {
  record: any;
};
const PickListTypeTable = (props: PropsTypes) => {
  const { record } = props;
  const dataSource: Array<any> = [];
  const columns: any = [
    {
      title: 'STT',
      dataIndex: 'index',
      width: 100,
      align: 'center',
    },
    {
      title: 'Giá trị',
      dataIndex: 'value',
      width: 'auto',
    },
  ];
  record?.configPickList?.configPickListOptions?.forEach(
    (item: any, index: number) => {
      const options = {
        index: index + 1,
        value: item?.name,
        key: index + 1,
      };
      dataSource?.push(options);
    },
  );

  return (
    <AppTable
      total={dataSource?.length}
      columns={columns}
      dataSource={dataSource}
      scroll={{ y: 'calc(100vh - 603px)' }}
      pagination={false}
      isPagination={false}
    />
  );
};
export default PickListTypeTable;
