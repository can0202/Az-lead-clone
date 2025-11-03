import { Col, Row } from 'antd';
import React from 'react';

import { pageSize } from 'shared/constants/AppConst';
import AppTable from 'components/atoms/AppTable';
import useResize from 'hook/useResize';

import useCustomerContact from './useCustomerContact';

type PropsTypes = {
  dataCustomerInfo: any;
};

const CustomerContact = (props: PropsTypes) => {
  const { dataCustomerInfo } = props;
  const isMobile = useResize(767);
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
      scroll={{ x: 1000 }}
      // scroll={{
      //   x: 1000,
      //   y: isMobile ? 'calc(-725px + 100vh)' : 'calc(-710px + 100vh)',
      // }}
      // scroll={{
      //   x: 1000,
      //   y: isMobile ? 'calc(-725px + 100vh)' : 'calc(-720px + 100vh)',
      // }}
      isFullScreen={false}
      pagination={false}
      isPagination={false}
      handleChangePage={handleChangeSearchParams}
    />
  );
};

export default CustomerContact;
