import { memo } from 'react';

import AppNotFound, { NotFoundType } from 'components/molecules/AppNotFound';
import AppTable from 'components/atoms/AppTable';
import AppText from 'components/atoms/AppText';
import IntlMessages from '@crema/utility/IntlMessages';
import AppTableWrapper from 'components/atoms/AppTableWrapper';

import useStep2 from './useStep2';

type PropsTypes = {
  current: number;
  propertyCodeConditions: Array<any>;
  customerCode: Array<string>;
  handleChangeCustomerCode: (customerCode: Array<string>) => void;
};
const Step2 = (props: PropsTypes) => {
  const {
    current,
    propertyCodeConditions,
    customerCode,
    handleChangeCustomerCode,
  } = props;
  const {
    loading,
    total,
    columns,
    dataSource,
    currentPage,
    setCurrentPage,
    handleSelectChange,
  } = useStep2(current, propertyCodeConditions, handleChangeCustomerCode);
  return (
    <>
      <AppText strong style={{ fontSize: 16, marginBottom: 12 }}>
        <IntlMessages id="common.pleaseSelectTheDatasetToMerge" />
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
          selectionType="radio"
          handleSelectChange={handleSelectChange}
          selectedRowKeys={customerCode}
          scroll={{ x: 1000, y: 300 }}
          // locale={{
          //   emptyText: <AppNotFound />,
          // }}
          hideOnSinglePage={false}
        />
      </AppTableWrapper>
    </>
  );
};
export default memo(Step2);
