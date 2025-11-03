import { AppState } from '@auth0/auth0-react';
import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';

import { loadState, saveState } from 'utils/LocalStore';

const useInventoriesConfigDisplay = (
  dataSource: Array<any>,
  formCode: string,
  setInventoriesColumns: (inventoriesColumns: Array<any>) => void,
  allColumns: Array<any>,
  defaultRightColumns: Array<any>,
  currentSelectedRows: Array<any>,
  setCurrentSelectedRows: (currentSelectedRows: Array<any>) => void,
) => {
  const { identifyEmployee } = useSelector<AppState, AppState['auth']>(
    ({ auth }) => auth,
  );
  const [openPop, setOpenPop] = useState(false);
  const [selectedRows, setSelectedRows] = useState([]);

  const handleSubmitForm = () => {
    // Lấy ra toàn bộ keys đã được chọn
    const selectedKeys = selectedRows?.map((item: any) => item.code);
    // Lọc với keys đã được chọn theo thứ tự sắp xếp của dataSource
    const keys: Array<string> = [];
    const options = [];
    dataSource?.map((item: any) => {
      if (selectedKeys.includes(item?.code)) {
        keys.push(item?.code);
        options.push(item);
      }
    });
    let newColumns: Array<any> = [allColumns[0]];
    keys.map((key: string) => {
      const item = allColumns?.find((item: any) => item?.dataIndex === key);
      newColumns.push(item);
    });
    let configOptions: any = loadState('configOptions') ?? {};
    let currIdentify: any = configOptions[identifyEmployee] ?? {};
    currIdentify = {
      ...currIdentify,
      [formCode]: {
        ...currIdentify[formCode],
        options: options,
        dataSource: dataSource,
      },
    };
    configOptions = {
      ...configOptions,
      [identifyEmployee]: currIdentify,
    };
    saveState('configOptions', configOptions);
    newColumns = [...newColumns, ...defaultRightColumns];
    setInventoriesColumns(newColumns);
    setCurrentSelectedRows(selectedRows);
    setOpenPop(false);
  };

  const handleCancelPop = () => {
    setOpenPop(false);
  };

  useEffect(() => {
    if (openPop) {
      setSelectedRows(currentSelectedRows);
    }
  }, [currentSelectedRows, openPop]);
  return {
    handleSubmitForm,
    openPop,
    setOpenPop,
    handleCancelPop,
    selectedRows,
    setSelectedRows,
  };
};
export default useInventoriesConfigDisplay;
