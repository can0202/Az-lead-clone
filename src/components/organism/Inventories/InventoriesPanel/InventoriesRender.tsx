import { Tooltip } from 'antd';

import IntlMessages from '@crema/utility/IntlMessages';
import AppTag from 'components/atoms/AppTag';

export const getOptionsMetadata = (metadata: any) => {
  const options: Array<any> = [];
  metadata?.map((item: any, index: number) => {
    options.push({
      key: item?.code,
      dataIndex: item?.code,
      name: item?.name,
      code: item?.code,
      index: index,
      disabled: item?.isSystem && !item?.isSortable ? true : false,
      isSystem: item?.isSystem ? true : false,
      isSortable: item?.isSortable ? true : false,
    });
  });
  return options;
};
export const renderColFromMetadata = (item: any) => {
  const code = item?.code;
  const col = {
    approveStatus: () => {
      return {
        title: <IntlMessages id="common.status" />,
        dataIndex: 'approveStatus',
        key: 'approveStatus',
        width: 120,
        render: (text, record) => {
          const status = record?.approveStatus;
          return <AppTag title={status?.name} color={status?.color} />;
        },
        // align: 'center',
      };
    },
    default: () => {
      return {
        title: item?.name,
        dataIndex: item?.code,
        key: item?.code,
        width: item?.width || 150,
        ellipsis: {
          showTitle: false,
        },
        isSystem: false,
        isSortable: item?.isSortable ? true : false,
        render: (_: any, record: any) => {
          const title = record[item?.code];
          return (
            <Tooltip title={title}>
              <div
                className="ellipsis-text"
                dangerouslySetInnerHTML={{
                  __html: title,
                }}
              />
            </Tooltip>
          );
        },
      };
    },
  };
  return (col[code] || col['default'])();
};
