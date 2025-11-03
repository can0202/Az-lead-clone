'use client';
import Board, { moveCard, changeCard } from '@asseinfo/react-kanban';
import React, { useCallback, useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Form, message } from 'antd';
import { AppState } from '@auth0/auth0-react';
import { useIntl } from 'react-intl';
import ReactDOM from 'react-dom';

import KanbanLoading from 'components/molecules/KanbanLoading';
import ChooseInventoryModal, {
  ChooseInventoryType,
} from 'components/organism/SalesProgram/ChooseInventoryModal';
import {
  onAddCustomerEmployeeInCharge,
  onAddMultipleTags,
  onChangeRankModeKanbanIndex,
  onCheckCustomerAccess,
  onDeleteCustomer,
  onGetCustomerKanbanByStatus,
  onSearchCustomerModeKanban,
  onUpdateStickyCustomer,
} from 'redux/actions/Customer';
import { pageSize } from 'shared/constants/AppConst';
import {
  ActionType,
  CustomerAction,
  DraftStrings,
} from 'shared/constants/AppVariables';
import AppLoader from '@crema/components/AppLoader';
import KanbanPaging from 'components/molecules/KanbanPaging';
import { CustomerPermission } from 'shared/constants/AppPermission';
import AppModalV3, { AppModalProps } from 'components/molecules/AppModalV3';
import { APP_MESSAGE } from 'shared/constants/AppMessage';

import AssignTags from '../AssignTags';
import AssignStaffInCharge from '../AssignEmployee';
import CustomerModal from '../CustomerModal';
import LaneHeader from './LaneHeader';
import BoardCard from './BoardCard';

import '@asseinfo/react-kanban/dist/styles.css';
type PropsType = {
  searchParams: any;
};

const KanbanDynamic = (props: PropsType) => {
  const { currentUser } = useSelector<AppState, AppState['auth']>(
    ({ auth }) => auth,
  );
  const { menuPermissions } = useSelector<AppState, AppState['auth']>(
    ({ auth }) => auth,
  );
  const permission: Array<string> = menuPermissions
    ? menuPermissions['customers']
    : [];
  const featureArr: Array<string> = [
    CustomerPermission.VIEW_DETAIL,
    CustomerPermission.EDIT,
    CustomerPermission.ATTACH_STAFF,
    CustomerPermission.DELETE,
    CustomerPermission.ADD_INVENTORY_INTERESTED,
    CustomerPermission.ATTACH_TAGS,
  ];
  const showAction = permission?.some((i) => featureArr.includes(i));
  const [form] = Form.useForm();
  const { messages } = useIntl();
  const dispatch = useDispatch();
  const { searchParams } = props;
  const [loading, setLoading] = useState(false);
  const [isRefresh, setIsRefresh] = useState(false);
  const infoInitial = {
    type: ActionType.ADD,
    record: null,
    lanesInfo: null,
    action: () => {},
  };
  const [chooseInventoryInfo, setChooseInventoryInfo] = useState<{
    type: ChooseInventoryType | undefined;
    action: () => void;
    record: any;
  }>({
    type: undefined,
    action: () => {},
    record: null,
  });
  const [chooseInventoryOpen, setChooseInventoryOpen] = useState(false);
  const [info, setInfo] = useState<any>(infoInitial);
  const [isOpenCustomerModal, setIsOpenCustomerModal] = useState(false);
  // App Modal
  const [modalProps, setModalProps] = useState<AppModalProps>({
    onClosable: () => {
      handleChangeModalProps({ open: false });
    },
    onOk: () => {
      handleChangeModalProps({ open: false });
    },
    onCancel: () => {
      handleChangeModalProps({ open: false });
    },
    disabled: true,
  });
  const [boardDetail, setBoardDetail] = useState<any>();
  const [columnLoading, setColumnLoading] = useState<any>({});
  const [columnPaging, setColumnPaging] = useState<any>({});
  const getColumnsPaging = useCallback((columns: any) => {
    const columnsPaging: any = {};
    columns?.forEach((column: any) => {
      columnsPaging[column.id] = 1;
    });
    return columnsPaging;
  }, []);
  const getColumnsLoading = useCallback((columns: any) => {
    const columnsLoading: any = {};
    columns?.forEach((column: any) => {
      columnsLoading[column.id] = false;
    });
    return columnsLoading;
  }, []);

  const getBoardDetail = useCallback((data: any) => {
    const columns: Array<any> = data || [];
    const board = {
      columns: columns,
    };
    setColumnPaging(getColumnsPaging(columns));
    setColumnLoading(getColumnsLoading(columns));
    return board;
  }, []);
  const fetchCustomerKanban = async (params?: any) => {
    setLoading(true);
    let newSearchParams = searchParams;
    newSearchParams = {
      ...newSearchParams,
      ...params,
      page: 1,
      pageSize: pageSize.KANBAN,
    };
    const res: any =
      (await dispatch(onSearchCustomerModeKanban(newSearchParams))) ?? [];
    const board = getBoardDetail(res);
    setLoading(false);
    setBoardDetail(board);
  };

  useEffect(() => {
    fetchCustomerKanban();
  }, [searchParams, isRefresh]);

  const handleChangeRank = useCallback(
    async (
      currCard,
      reqParams: any,
      boardDetail: any,
      currTotalElements: number,
      fromColumnId: string,
      updatedBoard: any,
    ) => {
      setLoading(true);
      const res: any = await dispatch(onChangeRankModeKanbanIndex(reqParams));
      if (res) {
        const newCard = {
          ...currCard,
          ...res,
        };
        const board = changeCard(updatedBoard, currCard.id, newCard);
        setBoardDetail(board);
        const currPage = columnPaging[fromColumnId];
        if (
          currTotalElements % pageSize.KANBAN === 0 &&
          currTotalElements / pageSize.KANBAN === currPage - 1 &&
          currPage !== 1
        ) {
          handlePageChange(currPage - 1, fromColumnId);
        }
      } else {
        message.open({
          type: 'error',
          content: 'Cập nhật thất bại!',
        });
        setBoardDetail(boardDetail);
      }
      setLoading(false);
    },
    [columnPaging],
  );

  const handleDragCardEnd = useCallback(
    (card, source, destination) => {
      const fromColumnId = source?.fromColumnId;
      const toColumnId = destination?.toColumnId;
      const index = destination?.toPosition;
      const reqParams = {
        code: card.code,
        status: toColumnId,
        index: index,
      };
      let currTotalElements = 0;
      const updatedBoard = moveCard(boardDetail, source, destination);
      const newColumn = updatedBoard?.columns?.map((column) => {
        let totalElements = column?.totalElements;
        if (column?.id === fromColumnId) {
          totalElements = totalElements - 1;
          currTotalElements = totalElements;
        }
        if (column?.id === toColumnId) totalElements = totalElements + 1;
        column.totalElements = totalElements;
        return {
          ...column,
        };
      });
      const newBoard = {
        columns: newColumn,
      };

      if (fromColumnId !== toColumnId)
        handleChangeRank(
          card,
          reqParams,
          boardDetail,
          currTotalElements,
          fromColumnId,
          updatedBoard,
        );
      setBoardDetail(newBoard);
    },
    [boardDetail],
  );

  const handleUpdateStickyTask = useCallback(
    async (currCard: any) => {
      const isSticky = currCard?.isSticky;
      const reqParams = {
        code: currCard.code,
        isSticky: !isSticky,
      };
      const newCard = {
        ...currCard,
        isSticky: !isSticky,
      };
      const updatedBoard = changeCard(boardDetail, currCard.id, newCard);
      setBoardDetail(updatedBoard);
      const res: any = await dispatch(onUpdateStickyCustomer(reqParams));
      if (!res) {
        const newCard = {
          ...currCard,
          isSticky: isSticky,
        };
        const updatedBoard = changeCard(boardDetail, currCard.id, newCard);
        setBoardDetail(updatedBoard);
      }
      setIsRefresh(true);
    },
    [boardDetail],
  );

  const handlePageChange = useCallback(
    async (page: number, currentColumn: string, isFooter?: boolean) => {
      if (!isFooter) {
        setColumnLoading((pre) => ({ ...pre, [currentColumn]: true }));
      }
      const newSearchParams = {
        ...searchParams,
        status: currentColumn,
        page: page,
        pageSize: pageSize.KANBAN,
      };
      const res: any = await dispatch(
        onGetCustomerKanbanByStatus(newSearchParams),
      );
      setLoading(false);
      if (res) {
        const { code: columnsId, elements: cards = [] } = res;
        const updatedColumns = (boardDetail?.columns || []).map((column) =>
          column.id === columnsId
            ? { ...column, totalElements: res?.total, cards }
            : column,
        );
        setBoardDetail({ ...boardDetail, columns: updatedColumns });
        setColumnPaging((pre) => ({ ...pre, [columnsId]: page }));
      }
      if (!isFooter) {
        setColumnLoading((pre) => ({ ...pre, [currentColumn]: false }));
      }

      // Handle scroll to top
      const scrollElement = document.querySelector(
        `[data-rbd-droppable-id="${currentColumn}"]`,
      );

      if (scrollElement) {
        scrollElement.scrollTo({
          top: 0,
          behavior: 'smooth',
        });
      }
    },
    [boardDetail],
  );

  // const handlePageChange = async (
  //   page: number,
  //   currentColumn: string,
  //   isFooter?: boolean,
  // ) => {
  //   if (!isFooter) {
  //     setColumnLoading((pre) => ({ ...pre, [currentColumn]: true }));
  //   }
  //   const newSearchParams = {
  //     ...searchParams,
  //     status: currentColumn,
  //     page: page,
  //     pageSize: pageSize.KANBAN,
  //   };
  //   const res: any = await dispatch(
  //     onGetCustomerKanbanByStatus(newSearchParams),
  //   );
  //   setLoading(false);
  //   if (res) {
  //     const { code: columnsId, elements: cards = [] } = res;
  //     const updatedColumns = (boardDetail?.columns || []).map((column) =>
  //       column.id === columnsId
  //         ? { ...column, totalElements: res?.total, cards }
  //         : column,
  //     );
  //     setBoardDetail({ ...boardDetail, columns: updatedColumns });
  //     setColumnPaging((pre) => ({ ...pre, [columnsId]: page }));
  //   }
  //   if (!isFooter) {
  //     setColumnLoading((pre) => ({ ...pre, [currentColumn]: false }));
  //   }

  //   console.log('currentColumn', currentColumn);

  //   // Handle scroll to top
  //   const scrollElement = document.querySelector(
  //     `[data-rbd-draggable-id="column-draggable-${currentColumn}"]`,
  //   );
  //   // const scrollElement = document.getElementsByClassName(
  //   //   `react-kanban-column-${currentColumn}`,
  //   // )[0];
  //   console.log('scrollElement', scrollElement);

  //   if (scrollElement) {
  //     scrollElement.scrollTo({
  //       top: 0,
  //       behavior: 'smooth',
  //     });
  //   }
  // };

  const handleOpenCustomerModal = (
    type: ActionType,
    record: any,
    lanesInfo?: any,
  ) => {
    const info = {
      draftString: DraftStrings.customer,
      type: type,
      action: () => {
        setIsRefresh((pre) => !pre);
      },
      record: record,
      lanesInfo: lanesInfo,
    };
    setInfo(info);
    setIsOpenCustomerModal(true);
  };

  const handleChangeModalProps = (values: AppModalProps) => {
    setModalProps((pre) => {
      return {
        ...pre,
        ...values,
      };
    });
  };

  const handleAction = useCallback(
    async (key: string, record: any, lanesInfo?: any) => {
      switch (key) {
        case CustomerAction.VIEW_DETAIL: {
          // View detail customer
          const req = {
            shopId: currentUser?.currentLoginShop?.id,
            code: record.code,
          };
          const res: any = await dispatch(onCheckCustomerAccess(req));
          if (res?.code == '200') {
            handleOpenCustomerModal(ActionType.VIEW, record, lanesInfo);
          } else {
            const messages = res?.message || APP_MESSAGE.NO_ACCESS;
            message.error(messages);
          }
          break;
        }
        case CustomerAction.ADD: {
          // Edit customer
          handleOpenCustomerModal(ActionType.ADD, record, lanesInfo);
          break;
        }
        case CustomerAction.EDIT: {
          // Edit customer
          const req = {
            shopId: currentUser?.currentLoginShop?.id,
            code: record.code,
          };
          const res: any = await dispatch(onCheckCustomerAccess(req));
          if (res?.code == '200') {
            handleOpenCustomerModal(ActionType.EDIT, record, lanesInfo);
          } else {
            const messages = res?.message || APP_MESSAGE.NO_ACCESS;
            message.error(messages);
          }
          break;
        }
        case CustomerAction.ATTACH_STAFF: {
          // Assign Staff In Charge
          const staffInCharges: Array<any> = record?.staffInCharges || [];
          handleChangeModalProps({
            open: true,
            title: messages['common.assignStaffToBeInCharge'] as string,
            children: (
              <AssignStaffInCharge
                form={form}
                handleChangeModalProps={handleChangeModalProps}
                staffInCharges={staffInCharges}
              />
            ),
            okText: messages['common.agree'] as string,
            onOk: async () => {
              handleChangeModalProps({ confirmLoading: true });
              const code = record?.code;
              const customers = [
                {
                  code: code,
                },
              ];
              const { employees } = form.getFieldsValue();
              const payload = {
                customers: customers,
                employee: employees,
              };
              const res: any = await dispatch(
                onAddCustomerEmployeeInCharge(payload),
              );
              if (res) {
                form.resetFields();
                setIsRefresh((pre) => !pre);
              }
              handleChangeModalProps({
                open: res ? false : true,
                confirmLoading: false,
              });
            },
            cancelText: messages['common.cancel'] as string,
            width: 480,
            disabled: false,
          });

          break;
        }
        case CustomerAction.DELETE: {
          // Delete customer
          handleChangeModalProps({
            open: true,
            title: messages['common.submit'] as string,
            children: (
              <span>
                {'Bạn có chắc chắn muốn xóa khách hàng'}{' '}
                <strong>{`${record?.code} - ${record?.name}`}</strong>
                {' không?'}
              </span>
            ),
            okText: messages['common.agree'] as string,
            onOk: async () => {
              handleChangeModalProps({ confirmLoading: true });
              await dispatch(onDeleteCustomer(record?.code));
              setIsRefresh((pre) => !pre);
              handleChangeModalProps({ open: false, confirmLoading: false });
            },
            cancelText: messages['common.cancel'] as string,
            width: 480,
            disabled: false,
          });
          break;
        }
        case CustomerAction.ADD_INVENTORY_INTERESTED: {
          // Add inventory interest
          const info = {
            type: ChooseInventoryType.ADD_INVETORY_INTEREST,
            action: () => {
              form.resetFields();
              setIsRefresh((pre) => !pre);
            },
            record: record,
          };
          setChooseInventoryInfo(info);
          setChooseInventoryOpen(true);
          break;
        }
        case CustomerAction.ATTACH_TAGS: {
          const currentTags: Array<any> = record?.tags ?? [];
          handleChangeModalProps({
            open: true,
            title: messages['common.assignTags'] as string,
            children: (
              <AssignTags
                form={form}
                handleChangeModalProps={handleChangeModalProps}
                currentTags={currentTags}
              />
            ),
            okText: messages['common.agree'] as string,
            onOk: async () => {
              const customers = [
                {
                  code: record?.code,
                },
              ];
              const { tags } = form.getFieldsValue();
              const payload = {
                customers,
                tags: tags || [],
              };
              handleChangeModalProps({
                confirmLoading: true,
              });
              const res: any = await dispatch(onAddMultipleTags(payload));

              if (res) {
                form.resetFields();
                setIsRefresh((pre) => !pre);
              }
              handleChangeModalProps({
                confirmLoading: false,
                open: res ? false : true,
              });
            },
            cancelText: messages['common.cancel'] as string,
            disabled: false,
          });
          break;
        }
        default:
          break;
      }
    },
    [searchParams],
  );

  useEffect(() => {
    if (boardDetail) {
      const columns = boardDetail?.columns ?? [];
      columns?.map((column: any, index: number) => {
        const columnsId = column?.id;
        const totalElements = column.totalElements;
        const currentDiv = document.getElementById(
          `column-paging-${columnsId}`,
        );
        currentDiv?.remove();
        const reactKanbanColumn = document
          .getElementsByClassName('react-kanban-column')
          .item(index);
        if (totalElements > pageSize.KANBAN) {
          const paging = React.cloneElement(
            <KanbanPaging
              columnPaging={columnPaging}
              handlePageChange={handlePageChange}
              columnsId={columnsId}
              totalElements={totalElements}
              setLoading={setLoading}
            />,
          );
          const div = document.createElement('div');
          div.id = `column-paging-${columnsId}`;
          div.className = 'column-paging';

          reactKanbanColumn.appendChild(div);
          reactKanbanColumn.classList.add('react-kanban-column-paging');
          const kanban = document.getElementById(`column-paging-${columnsId}`);
          const scrollElement = document.getElementsByClassName(
            `react-kanban-column-body-${columnsId}`,
          )[0];
          if (scrollElement) {
            // scrollElement.scrollTo({
            //   top: 0,
            //   behavior: 'smooth',
            // });
          } else {
            reactKanbanColumn.children[1].classList.add(
              `react-kanban-column-body-${columnsId}`,
            );
          }
          ReactDOM.render(paging, kanban); // eslint-disable-line react/no-deprecated
        } else {
          reactKanbanColumn.classList.remove('react-kanban-column-paging');
        }
      });
    }
  }, [boardDetail]);

  return (
    <div>
      {loading && <AppLoader style={{ zIndex: 99 }} />}
      {loading && !boardDetail && <KanbanLoading laneNumber={4} />}
      {boardDetail && (
        <Board
          renderCard={(card, column) => {
            return (
              <BoardCard
                card={card}
                handleAction={handleAction}
                handleUpdateStickyTask={handleUpdateStickyTask}
                permission={permission}
                showAction={showAction}
              />
            );
          }}
          renderColumnHeader={(column) => {
            const columnId = column?.id;
            const loading = columnLoading[columnId];
            return (
              <LaneHeader
                loading={loading}
                column={column}
                permission={permission}
                handleAction={handleAction}
                handlePageChange={handlePageChange}
              />
            );
          }}
          allowRemoveLane
          allowRenameColumn
          allowRemoveCard
          onCardDragEnd={handleDragCardEnd}
        >
          {boardDetail}
        </Board>
      )}

      <CustomerModal
        info={info}
        isOpen={isOpenCustomerModal}
        setIsOpen={setIsOpenCustomerModal}
      />
      <AppModalV3 {...modalProps} />
      <ChooseInventoryModal
        info={chooseInventoryInfo}
        isOpen={chooseInventoryOpen}
        setIsOpen={setChooseInventoryOpen}
      />
    </div>
  );
};

export default KanbanDynamic;
