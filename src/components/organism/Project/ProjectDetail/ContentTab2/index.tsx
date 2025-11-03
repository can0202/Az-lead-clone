import React, { use } from 'react';

import AppTable from 'components/atoms/AppTable';
import useViewportHeight from 'hook/useViewportHeight';
import useResize from 'hook/useResize';

type Props = {
  dataSource: any;
  columns: any;
};

const ContentTab2 = (props: Props) => {
  const { dataSource, columns } = props;
  const viewPort = useViewportHeight();
  const isMobile = useResize(767);
  return (
    <AppTable
      total={dataSource?.length}
      columns={columns}
      dataSource={dataSource}
      isPagination={false}
      scroll={{
        x: 500,
        y: isMobile ? `${viewPort - 350}px` : 'calc(100vh - 520px)',
      }}
      isFullScreen={false}
    />
  );
};

export default ContentTab2;
