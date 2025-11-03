import { memo } from 'react';

import AppText from 'components/atoms/AppText';
import IntlMessages from '@crema/utility/IntlMessages';
import AppTable from 'components/atoms/AppTable';
import AppTableWrapper from 'components/atoms/AppTableWrapper';
import { pageSize } from 'shared/constants/AppConst';

import useStep3 from './useStep3';

type PropsTypes = {
  current: number;
  customerCode: Array<any>;
  setTblLabels: (tblLabels: Array<any>) => void;
  setTblEntries: (tblEntries: Array<any>) => void;
  selectedRows: Array<any>;
  setSelectedRows: (selectedRows: Array<any>) => void;
};
const Step3 = (props: PropsTypes) => {
  const {
    current,
    customerCode,
    setTblLabels,
    setTblEntries,
    selectedRows,
    setSelectedRows,
  } = props;
  const {
    loading,
    total,
    columns,
    dataSource,
    currentPage,
    setCurrentPage,
    handleChangeSearchParams,
    handleSelectChange,
  } = useStep3(
    current,
    customerCode,
    setTblLabels,
    setTblEntries,
    selectedRows,
    setSelectedRows,
  );
  return (
    <>
      <AppText strong style={{ fontSize: 16 }}>
        <IntlMessages id="common.listOfDuplicateData" />
      </AppText>
      <AppTableWrapper>
        <AppTable
          style={{ marginTop: 0 }}
          loading={loading}
          total={total}
          columns={columns}
          dataSource={dataSource}
          current={currentPage}
          setCurrent={setCurrentPage}
          selectionType="checkbox"
          pageSize={pageSize.DEFAULT}
          handleChangePage={handleChangeSearchParams}
          scroll={{ x: 1000, y: 300 }}
          defaultSelectedRows={selectedRows}
          selectedRowKeys={selectedRows?.map((item: any) => item?.code)}
          handleSelectChange={handleSelectChange}
          hideOnSinglePage={true}
        />
      </AppTableWrapper>
    </>
  );
};
export default memo(Step3);
