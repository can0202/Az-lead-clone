import { Tooltip } from 'antd';

import IntlMessages from '@crema/utility/IntlMessages';
import AppTag from 'components/atoms/AppTag';
import AppText from 'components/atoms/AppText';
import AvatarGroupDisplay from 'components/molecules/AvatarGroupDisplay';
import { getDateTimeString } from 'utils/DateHelper';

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
    staffInCharges: () => {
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
          const staffInCharges: Array<any> = record?.staffInCharges ?? [];
          return (
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'flex-start',
              }}
            >
              <AvatarGroupDisplay items={staffInCharges} maxCount={3} />
            </div>
          );
        },
      };
    },
    specialStaffInChargesExtra: () => {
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
          const specialStaffInChargesExtra: Array<any> =
            record?.specialStaffInChargesExtra ?? [];
          return (
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'flex-start',
              }}
            >
              <AvatarGroupDisplay
                items={specialStaffInChargesExtra}
                maxCount={3}
              />
            </div>
          );
        },
      };
    },
    tags: () => {
      return {
        title: <IntlMessages id="common.tags" />,
        dataIndex: 'tags',
        key: 'tags',
        width: 170,
        render: (text, record) => {
          const tags: Array<any> = record?.tags ?? [];
          return (
            <Tooltip
              style={{
                alignItems: 'center',
                overflow: 'hidden',
              }}
              className="limit-text limit-text-1"
              title={tags
                ?.map((item: any, index: number) => {
                  return item?.name;
                })
                .join(', ')}
            >
              {tags?.map((item: any, index: number) => {
                return (
                  <AppTag key={index} title={item?.name} color={item?.color} />
                );
              })}
            </Tooltip>
          );
        },
      };
    },
    status: () => {
      return {
        title: <IntlMessages id="common.status" />,
        dataIndex: 'status',
        key: 'status',
        width: 150,
        render: (text, record) => {
          const status = record?.status;
          return <AppTag title={status?.name} color={status?.color} />;
        },
      };
    },
    createdDate: () => {
      return {
        title: <IntlMessages id="common.createdDate" />,
        dataIndex: 'createdDate',
        key: 'createdDate',
        width: 150,
        render: (_: any, record: any) => {
          return (
            <Tooltip title={record?.createdDate ?? ''}>
              <AppText ellipsis>
                {getDateTimeString(record?.createdDate)}
              </AppText>
            </Tooltip>
          );
        },
      };
    },
    updatedDate: () => {
      return {
        title: <IntlMessages id="common.updatedDate" />,
        dataIndex: 'updatedDate',
        key: 'updatedDate',
        width: 150,
        render: (_: any, record: any) => {
          return (
            <Tooltip title={record?.updatedDate ?? ''}>
              <AppText ellipsis>
                {getDateTimeString(record?.updatedDate)}
              </AppText>
            </Tooltip>
          );
        },
      };
    },
    phone: () => {
      return {
        title: <IntlMessages id="common.phone" />,
        dataIndex: 'phone',
        key: 'phone',
        width: 150,
        render: (_: any, record: any) => {
          return (
            <Tooltip title={record?.phone}>
              <div
                style={{
                  width: 'fit-content',
                  letterSpacing: 1,
                }}
              >
                {record?.phone}
              </div>
            </Tooltip>
          );
        },
      };
    },
    description: () => {
      return {
        title: <IntlMessages id="common.note" />,
        dataIndex: 'description',
        key: 'description',
        width: 150,
        render: (_: any, record: any) => {
          return (
            <Tooltip title={record?.description}>
              <div className="ellipsis-text">{record?.description}</div>
            </Tooltip>
          );
        },
      };
    },
    default: () => {
      return {
        title: item?.name,
        dataIndex: item?.code,
        key: item?.code,
        width: item?.width || 170,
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
                style={{
                  width: 'fit-content',
                }}
              >
                <div
                  className="ellipsis-text"
                  dangerouslySetInnerHTML={{
                    __html: title,
                  }}
                />
              </div>
            </Tooltip>
          );
        },
      };
    },
  };
  return (col[code] || col['default'])();
};
