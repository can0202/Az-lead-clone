import React from 'react';

import AppTable from 'components/atoms/AppTable';
import useViewportHeight from 'hook/useViewportHeight';

type PropsTypes = {
  dataSource: any;
  columns: any;
};

const ContentTab2 = (props: PropsTypes) => {
  const { dataSource, columns } = props;
  const viewPort = useViewportHeight();
  return (
    <AppTable
      total={dataSource?.length}
      bordered={false}
      columns={columns}
      dataSource={dataSource}
      pagination={false}
      isPagination={false}
      isFullScreen={false}
      scroll={{ y: `${viewPort - 481}px` }}
    />
  );
};

export default ContentTab2;
