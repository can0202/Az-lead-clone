import React from 'react';
import { Checkbox, Tooltip } from 'antd';

import AppTable from 'components/atoms/AppTable';
import useViewportHeight from 'hook/useViewportHeight';
import AppText from 'components/atoms/AppText';
import IntlMessages from '@crema/utility/IntlMessages';

type PropsTypes = {
  dataSource: any;
  loading: boolean;
};
const ContentTab2 = (props: PropsTypes) => {
  const { dataSource, loading } = props;
  const viewPort = useViewportHeight();

  const columns: any = [
    {
      title: 'STT',
      dataIndex: 'index',
      render: (text, record) => {
        return <div>{record.index + 1}</div>;
      },
      width: 50,
      align: 'center',
    },
    {
      index: 'code',
      title: <IntlMessages id="common.propertyCode" />,
      width: 80,
      dataIndex: 'code',
      render: (_: any, record: any) => {
        return (
          <Tooltip title={record?.code}>
            <AppText ellipsis>{record?.code}</AppText>
          </Tooltip>
        );
      },
    },
    {
      index: '2',
      title: <IntlMessages id="common.propertyName" />,
      width: 120,
      dataIndex: 'name',
      ellipsis: {
        showTitle: false,
      },
      render: (_: any, record: any) => {
        return (
          <Tooltip title={record?.name}>
            <AppText ellipsis>{record?.name}</AppText>
          </Tooltip>
        );
      },
    },
    {
      index: '3',
      title: <IntlMessages id="common.propertyType" />,
      dataIndex: 'type',
      width: 120,
      ellipsis: {
        showTitle: false,
      },
      render: (_: any, record: any) => {
        return (
          <Tooltip title={record?.configDataType?.name ?? '-'}>
            <AppText ellipsis>{record?.configDataType?.name ?? '-'}</AppText>
          </Tooltip>
        );
      },
    },
    {
      index: '4',
      title: <IntlMessages id="common.advancedFilterConditions" />,
      dataIndex: 'isAllowDynamicSearch',
      align: 'center',
      width: 100,
      render: (_: any, record: any) => {
        const isEnabledDynamicSearch = record?.isEnabledDynamicSearch;
        return <Checkbox disabled={true} checked={isEnabledDynamicSearch} />;
      },
    },
  ];

  return (
    <AppTable
      loading={loading}
      total={dataSource?.length}
      columns={columns}
      isShowTitle={false}
      dataSource={dataSource}
      pagination={false}
      isPagination={false}
      scroll={{ x: 1000, y: `${viewPort - 481}px` }}
      isFullScreen={false}
    />
  );
};

export default ContentTab2;
