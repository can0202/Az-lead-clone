import { memo, useEffect, useState } from 'react';

import AppPagination from 'components/atoms/AppPagination';
import { pageSize } from 'shared/constants/AppConst';

type KanbanPagingProps = {
  columnPaging: any;
  handlePageChange: (
    page: number,
    columnsId: string,
    isFooter?: boolean,
  ) => void;
  columnsId: string;
  totalElements: number;
  setLoading?: any;
};

const KanbanPaging = (props: KanbanPagingProps) => {
  const {
    columnPaging,
    handlePageChange,
    columnsId,
    totalElements,
    setLoading,
  } = props;
  const [current, setCurrent] = useState(1);

  useEffect(() => {
    if (!columnPaging[columnsId]) return;
    setCurrent(columnPaging[columnsId]);
  }, [columnPaging]);

  return (
    <AppPagination
      responsive={true}
      size="small"
      current={current}
      total={totalElements ?? 0}
      pageSize={pageSize.KANBAN}
      onChange={(page) => {
        handlePageChange(page, columnsId, true);
        setLoading(true);
      }}
      showLessItems
      hideOnSinglePage={true}
      itemRender={(page, type) => {
        switch (type) {
          case 'prev':
            return (
              <div>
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
                    d="M8.77519 4.55806C9.01927 4.80214 9.01927 5.19786 8.77519 5.44194L4.84214 9.375H16.6666C17.0118 9.375 17.2916 9.65482 17.2916 10C17.2916 10.3452 17.0118 10.625 16.6666 10.625H4.84214L8.77519 14.5581C9.01927 14.8021 9.01927 15.1979 8.77519 15.4419C8.53112 15.686 8.13539 15.686 7.89131 15.4419L2.89131 10.4419C2.64723 10.1979 2.64723 9.80214 2.89131 9.55806L7.89131 4.55806C8.13539 4.31398 8.53112 4.31398 8.77519 4.55806Z"
                    fill="#111418"
                  />
                </svg>
              </div>
            );
          case 'next':
            return (
              <div>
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
              </div>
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
  );
};
export default memo(KanbanPaging);
