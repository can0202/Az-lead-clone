import AppText from 'components/atoms/AppText';
import AppSortableTable from 'components/molecules/AppSortableTable';

type PropsTypes = {
  selectedRows: Array<any>;
  setSelectedRows: (selectedRows: Array<any>) => void;
  dataSource: Array<any>;
  setDataSource: (dataSource: Array<any>) => void;
};
const ConfigDisplayTable = (props: PropsTypes) => {
  const { selectedRows, setSelectedRows, dataSource, setDataSource } = props;
  const columns: any = [
    {
      key: 'sort',
      width: 60,
      align: 'center',
    },
    {
      title: 'STT',
      dataIndex: 'index',
      key: 'index',
      width: 50,
      align: 'center',
      render: (text, record) => {
        const index = record?.index + 1;
        return <AppText ellipsis>{index}</AppText>;
      },
    },
    {
      title: 'Trường thông tin',
      dataIndex: 'name',
      key: 'name',
      width: 200,
    },
  ];
  const handleSelectChange = async (
    selectedRowKeys: React.Key[],
    selectedRows: Array<any>,
  ) => {
    setSelectedRows(selectedRows);
  };
  return (
    <AppSortableTable
      dataSource={dataSource}
      setDataSource={setDataSource}
      columns={columns}
      selectedRows={selectedRows}
      handleSelectChange={handleSelectChange}
    />
  );
};
export default ConfigDisplayTable;
