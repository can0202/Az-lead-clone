import { Col, Row } from 'antd';
import React from 'react';

import { pageSize } from 'shared/constants/AppConst';
import AppTable from 'components/atoms/AppTable';

import useCustomerContact from './useCustomerContact';

type PropsTypes = {
  dataCustomerInfo: any;
};

const CustomerContact = (props: PropsTypes) => {
  const { dataCustomerInfo } = props;
  const {
    columns,
    dataSource,
    currentPage,
    setCurrentPage,
    handleChangeSearchParams,
  } = useCustomerContact(dataCustomerInfo);
  return (
    <AppTable
      bordered={false}
      dataSource={dataSource}
      columns={columns}
      current={currentPage}
      setCurrent={setCurrentPage}
      total={dataSource?.length}
      pageSize={pageSize.DEFAULT}
      scroll={{ y: 1000 }}
      pagination={false}
      handleChangePage={handleChangeSearchParams}
    />
  );
};

export default CustomerContact;
