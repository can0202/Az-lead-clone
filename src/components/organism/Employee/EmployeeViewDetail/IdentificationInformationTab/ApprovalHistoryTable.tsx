import { Card } from 'antd';
import { useEffect, useState } from 'react';
import { useIntl } from 'react-intl';

import AppTable from 'components/atoms/AppTable';
import { pageSize } from 'shared/constants/AppConst';
import AppText from 'components/atoms/AppText';
import AppTypo from 'components/atoms/AppTypo';
import useResize from 'hook/useResize';
import useViewportHeight from 'hook/useViewportHeight';

type ApprovalHistoryTableProps = {
  loading: boolean;
  dataSource: Array<any>;
};

export const ApprovalHistoryTable = (props: ApprovalHistoryTableProps) => {
  const { loading, dataSource } = props;
  const isMobile = useResize(767);
  const viewPort = useViewportHeight();
  const { messages } = useIntl();
  const [data, setData] = useState([]);
  const columns: any = [
    {
      title: 'STT',
      dataIndex: 'index',
      key: 'index',
      width: 60,
      align: 'center',
    },
    {
      title: messages['common.type'] as string,
      dataIndex: 'type',
      key: 'type',
      width: 100,
      render: (_: any, record: any) => {
        return <AppText ellipsis>{record?.type?.name ?? ''}</AppText>;
      },
    },
    {
      title: messages['common.content'] as string,
      dataIndex: 'reason',
      key: 'reason',
      width: 100,
    },
    {
      title: messages['common.assignees'] as string,
      dataIndex: 'assigner',
      key: 'assigner',
      width: 200,
      render: (_: any, record: any) => {
        return <AppText ellipsis>{record?.createdBy?.name ?? ''}</AppText>;
      },
    },
    {
      title: messages['common.email'] as string,
      dataIndex: 'email',
      key: 'email',
      width: 200,
      render: (_: any, record: any) => {
        return <AppText ellipsis>{record?.createdBy?.email ?? ''}</AppText>;
      },
    },

    {
      title: messages['common.phone'] as string,
      dataIndex: 'phone',
      key: 'phone',
      width: 100,
      render: (_: any, record: any) => {
        return <AppText ellipsis>{record?.createdBy?.phone ?? ''}</AppText>;
      },
    },
    {
      title: messages['common.processingTime'] as string,
      dataIndex: 'createdDate',
      key: 'createdDate',
      width: 150,
    },
  ];

  useEffect(() => {
    const data = dataSource?.map((item, index) => ({
      ...item,
      index: index + 1,
    }));
    setData(data);
  }, [dataSource]);

  return (
    <AppTable
      loading={loading}
      columns={columns}
      dataSource={data}
      total={data.length}
      current={1}
      pageSize={pageSize.DEFAULT}
      scroll={{
        x: 1000,
        y: isMobile ? `${viewPort - 553}px` : 'calc(-720px + 100vh)',
      }}
      isFullScreen={false}
      showResult={false}
      leftToolbarAppend={
        <AppTypo variant="p-md-med">Lịch sử phê duyệt</AppTypo>
      }
    />
  );
};
