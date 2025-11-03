import React, { useEffect, useRef, useState } from 'react';
import clsx from 'clsx';
import { Skeleton, Table, Pagination } from 'antd';
import { TableProps } from 'antd/lib';
import { Resizable } from 'react-resizable';
import type { ResizeCallbackData } from 'react-resizable';
import { RowSelectionType, TableRowSelection } from 'antd/es/table/interface';

import AppNotFound from 'components/molecules/AppNotFound';
import AppLoader from '@crema/components/AppLoader';
import { pageSize as pageSizeDefault } from 'shared/constants/AppConst';
import useResize from 'hook/useResize';

import styles from './style.module.scss';
import AppTag from '../AppTag';

const ResizableTitle = (
  props: React.HTMLAttributes<any> & {
    onResize: (
      e: React.SyntheticEvent<Element>,
      data: ResizeCallbackData,
    ) => void;
    width: number;
  },
) => {
  const { onResize, width, ...restProps } = props;

  if (!width) {
    return <th {...restProps} />;
  }

  return (
    <Resizable
      width={width}
      height={0}
      handle={
        <span
          className="react-resizable-handle"
          onClick={(e) => {
            e.stopPropagation();
          }}
        />
      }
      onResize={onResize}
      draggableOpts={{ enableUserSelectHack: false }}
    >
      <th {...restProps} />
    </Resizable>
  );
};

interface AppTableProps {
  loading?: boolean;
  current?: number | undefined;
  setCurrent?: (current: number) => void;
  pageSize?: number;
  total?: number;
  [x: string]: any;
  handleChangePage?: (values: any, emptyParams?: boolean) => void;
  handleClickRow?: (record: any) => void;
  handleDoubleClickRow?: (record: any) => void;
  handleSelectChange?: (
    selectedRowKeys: React.Key[],
    selectedRows?: any,
  ) => void;
  selectionType?: RowSelectionType;
  isResizeTable?: boolean;
  hideOnSinglePage?: boolean;
  defaultSelectedRows?: Array<any>;
  selectedRowKeys?: Array<string>;
  leftToolbarAppend?: any;
  rightToolbarAppend?: any;
  middleToolbarAppend?: any;
  showTitle?: boolean;
  showResult?: boolean;
  isPagination?: boolean;
  isFilter?: boolean;
  isFullScreen?: boolean;
  searchWithDefaultValues?: boolean;
}

const AppTable = (props: AppTableProps & TableProps) => {
  const fixed = 'right';
  const {
    columns,
    loading = false,
    current,
    setCurrent,
    pageSize = pageSizeDefault.DEFAULT,
    total = 0,
    handleChangePage,
    handleClickRow,
    handleDoubleClickRow,
    pagination = false,
    isPagination = true,
    isFilter = true,
    isFullScreen = true,
    handleSelectChange,
    selectionType = undefined,
    hideOnSinglePage = true,
    selectedRowKeys = [],
    leftToolbarAppend,
    rightToolbarAppend,
    middleToolbarAppend,
    showTitle = true,
    showResult = true,
    searchWithDefaultValues = true,
    defaultSelectedRows = [],
  } = props;

  const tableRef = useRef<any>(null);
  const [columnsData, setColumnsData] = useState<any>();
  const [focusedRow, setFocusedRow] = useState<Array<any>>([]);
  const isMobile = useResize(767);

  useEffect(() => {
    setColumnsData(columns);
  }, [columns]);

  const handleChange = (page: any) => {
    if (setCurrent) {
      setCurrent(page ?? 1);
    }

    if (handleChangePage) {
      handleChangePage?.({
        page: page ?? 1,
      });
    }
    // Handle scroll to top
    if (tableRef.current) {
      tableRef.current.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };
  const rowClassName = (record: any, index: number) => {
    let className = '';
    if (focusedRow?.includes(record.key)) {
      className = className + ' selected-row';
    } else {
      className = className.replace('selected-row', '');
    }
    if (record?.isExpired) {
      className = className + ' expired-row';
    }
    if (record?.disabled) {
      className = className + ' disabled-row';
    }
    if (record?.hasLeftDepartment) {
      className = className + ' left-department-row';
    }
    return className;
  };

  const handleResize =
    (index: number) =>
    (_: React.SyntheticEvent<Element>, { size }: ResizeCallbackData) => {
      const newColumns = [...columnsData];
      newColumns[index] = {
        ...newColumns[index],
        width: size.width > 50 ? size.width : 50,
      };
      setColumnsData(newColumns);
    };

  const mergeColumns: any = columnsData?.map((col, index) => {
    return {
      onHeaderCell: (column: any) => ({
        width: column.width > 50 ? column.width : 50,
        onResize: handleResize(index) as React.ReactEventHandler<any>,
        fixed: fixed,
      }),
      ...col,
    };
  });

  const onSelectChange = (
    selectedKeys: React.Key[],
    selectedRecords: any[],
  ) => {
    const preSelectedMap = new Map(
      defaultSelectedRows.map((item) => [item.code, item]),
    );
    const updatedSelectedRows = new Map(preSelectedMap);

    // Thêm hoặc cập nhật các bản ghi mới được chọn
    selectedRecords.forEach((record) =>
      updatedSelectedRows.set(record?.code, record),
    );

    // Loại bỏ các bản ghi không còn được chọn
    updatedSelectedRows.forEach((_, key) => {
      if (!selectedKeys.includes(key as string)) {
        updatedSelectedRows.delete(key);
      }
    });
    handleSelectChange?.(
      [...updatedSelectedRows.keys()],
      [...updatedSelectedRows.values()],
    );
  };

  const rowSelection: TableRowSelection<any> = {
    ...props.rowSelection,
    type: selectionType,
    preserveSelectedRowKeys: true,
    selectedRowKeys: selectedRowKeys,
    onChange: onSelectChange,
    getCheckboxProps: (record: any) => ({
      disabled: record.disabled === true, // Column configuration not to be checked
    }),
  };

  return (
    <Table
      ref={tableRef}
      bordered={false}
      components={{
        header: {
          cell: ResizableTitle,
        },
        ...props.components,
      }}
      onRow={(record) => {
        return {
          onDoubleClick: (e) => {
            handleDoubleClickRow?.(record);
          },
          onClick: (e) => {
            handleClickRow?.(record);
            const focusedRow: string = record.key;
            setFocusedRow([focusedRow]);
          },
        };
      }}
      rowSelection={selectionType ? rowSelection : undefined}
      rowClassName={rowClassName}
      rowKey="id"
      scroll={{ y: pageSize * 48 }}
      locale={{
        emptyText: loading ? (
          <></>
        ) : (
          <AppNotFound searchWithDefaultValues={searchWithDefaultValues} />
        ),
      }}
      loading={{
        spinning: loading,
        indicator: <AppLoader />,
      }}
      title={() =>
        showTitle && (
          <div className={styles.toolbar_table}>
            <div className={styles.left_toolbar}>
              {selectionType == 'checkbox' && selectedRowKeys?.length > 0 && (
                <AppTag
                  title={`Đã chọn ${selectedRowKeys?.length ?? 0}`}
                  style={{ margin: 0 }}
                />
              )}
              {leftToolbarAppend && (
                <div className={styles.left_toolbar_append}>
                  {leftToolbarAppend}
                </div>
              )}

              {showResult && (
                <>
                  {loading ? (
                    <Skeleton.Input
                      active
                      size="small"
                      style={{ height: '18px', display: 'flex' }}
                    />
                  ) : (
                    <>
                      <span className="title_result">{`Có ${total ?? 0} kết quả`}</span>
                    </>
                  )}
                </>
              )}

              {middleToolbarAppend}
            </div>
            <div className={styles.right_toolbar}>
              {rightToolbarAppend && (
                <div className={styles.right_toolbar_append}>
                  {rightToolbarAppend}
                </div>
              )}
              {isPagination && !isMobile && (
                <Pagination
                  responsive={true}
                  hideOnSinglePage={hideOnSinglePage}
                  total={total}
                  current={current}
                  pageSize={pageSize ?? pageSizeDefault.DEFAULT}
                  className={styles.pagination_table}
                  showSizeChanger={false}
                  onChange={handleChange}
                  itemRender={(page, type) => {
                    switch (type) {
                      case 'prev':
                        return (
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="20"
                            height="20"
                            viewBox="0 0 20 20"
                            fill="none"
                          >
                            <path
                              fill-rule="evenodd"
                              clip-rule="evenodd"
                              d="M8.77532 4.55806C9.01939 4.80214 9.01939 5.19786 8.77532 5.44194L4.84226 9.375H16.6667C17.0119 9.375 17.2917 9.65482 17.2917 10C17.2917 10.3452 17.0119 10.625 16.6667 10.625H4.84226L8.77532 14.5581C9.01939 14.8021 9.01939 15.1979 8.77532 15.4419C8.53124 15.686 8.13551 15.686 7.89143 15.4419L2.89143 10.4419C2.64735 10.1979 2.64735 9.80214 2.89143 9.55806L7.89143 4.55806C8.13551 4.31398 8.53124 4.31398 8.77532 4.55806Z"
                              fill="#111418"
                            />
                          </svg>
                        );
                      case 'next':
                        return (
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="20"
                            height="20"
                            viewBox="0 0 20 20"
                            fill="none"
                          >
                            <path
                              fill-rule="evenodd"
                              clip-rule="evenodd"
                              d="M11.2246 4.55806C11.4687 4.31398 11.8644 4.31398 12.1085 4.55806L17.1085 9.55806C17.3526 9.80214 17.3526 10.1979 17.1085 10.4419L12.1085 15.4419C11.8644 15.686 11.4687 15.686 11.2246 15.4419C10.9806 15.1979 10.9806 14.8021 11.2246 14.5581L15.1577 10.625H3.33325C2.98807 10.625 2.70825 10.3452 2.70825 10C2.70825 9.65482 2.98807 9.375 3.33325 9.375H15.1577L11.2246 5.44194C10.9806 5.19786 10.9806 4.80214 11.2246 4.55806Z"
                              fill="#111418"
                            />
                          </svg>
                        );
                      case 'page':
                        return <div>{page}</div>;
                      case 'jump-prev':
                        return <div>...</div>;
                      case 'jump-next':
                        return <div>...</div>;
                      // default:
                      //   return <div>{page}</div>;
                    }
                  }}
                />
              )}
            </div>
          </div>
        )
      }
      footer={() =>
        isMobile && isPagination ? (
          <Pagination
            responsive={true}
            hideOnSinglePage={hideOnSinglePage}
            total={total}
            current={current}
            pageSize={pageSize ?? pageSizeDefault.DEFAULT}
            className={styles.pagination_table}
            showSizeChanger={false}
            onChange={handleChange}
            itemRender={(page, type) => {
              switch (type) {
                case 'prev':
                  return (
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="20"
                      height="20"
                      viewBox="0 0 20 20"
                      fill="none"
                    >
                      <path
                        fill-rule="evenodd"
                        clip-rule="evenodd"
                        d="M8.77532 4.55806C9.01939 4.80214 9.01939 5.19786 8.77532 5.44194L4.84226 9.375H16.6667C17.0119 9.375 17.2917 9.65482 17.2917 10C17.2917 10.3452 17.0119 10.625 16.6667 10.625H4.84226L8.77532 14.5581C9.01939 14.8021 9.01939 15.1979 8.77532 15.4419C8.53124 15.686 8.13551 15.686 7.89143 15.4419L2.89143 10.4419C2.64735 10.1979 2.64735 9.80214 2.89143 9.55806L7.89143 4.55806C8.13551 4.31398 8.53124 4.31398 8.77532 4.55806Z"
                        fill="#111418"
                      />
                    </svg>
                  );
                case 'next':
                  return (
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="20"
                      height="20"
                      viewBox="0 0 20 20"
                      fill="none"
                    >
                      <path
                        fill-rule="evenodd"
                        clip-rule="evenodd"
                        d="M11.2246 4.55806C11.4687 4.31398 11.8644 4.31398 12.1085 4.55806L17.1085 9.55806C17.3526 9.80214 17.3526 10.1979 17.1085 10.4419L12.1085 15.4419C11.8644 15.686 11.4687 15.686 11.2246 15.4419C10.9806 15.1979 10.9806 14.8021 11.2246 14.5581L15.1577 10.625H3.33325C2.98807 10.625 2.70825 10.3452 2.70825 10C2.70825 9.65482 2.98807 9.375 3.33325 9.375H15.1577L11.2246 5.44194C10.9806 5.19786 10.9806 4.80214 11.2246 4.55806Z"
                        fill="#111418"
                      />
                    </svg>
                  );
                case 'page':
                  return <div>{page}</div>;
                case 'jump-prev':
                  return <div>...</div>;
                case 'jump-next':
                  return <div>...</div>;
                // default:
                //   return <div>{page}</div>;
              }
            }}
          />
        ) : (
          false
        )
      }
      pagination={
        pagination
          ? {
              pageSize: pageSize,
              className: styles.pagination_table,
              ...pagination,
            }
          : false
      }
      {...props}
      className={clsx(
        {
          [styles.table]: true,
          [styles.table_mobile]: isMobile,
          [styles.table_mobile_unpagination]: isMobile && total < pageSize,
          [styles.table_mobile_pagination]: isMobile && total > pageSize,
          [styles.table_mobile_fullScreen]: isMobile && isFullScreen,
          [styles.table_mobile_fullScreen_unpagination]:
            isMobile && isFullScreen && total < pageSize,
          [styles.loading]: loading,
          [styles.empty]: total === 0 && !loading,
          [styles.empty_resizable]:
            props.isResizeTable && total === 0 && !loading,
          [styles.resizable]: props.isResizeTable,
          [styles.empty_loading]: loading && total < pageSize,
          [styles.loading]: loading,
          [styles.hidden_title]: !showTitle,
        },
        props.className,
      )}
      columns={mergeColumns}
    />
  );
};

export default AppTable;
