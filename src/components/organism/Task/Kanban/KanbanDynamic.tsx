'use client';

import Board, { moveCard, changeCard } from '@asseinfo/react-kanban';
import React, { useCallback, useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Form, message } from 'antd';
import { AppState } from '@auth0/auth0-react';
import { useIntl } from 'react-intl';
import ReactDOM from 'react-dom';

import { ActionType, TaskAction } from 'shared/constants/AppVariables';
import AppLoader from '@crema/components/AppLoader';
import {
  onAssginEmployee,
  onChangeRankModeKanbanIndex,
  onCheckTaskAccess,
  onDeleteTask,
  onGetTasksKanban,
  onGetTasksKanbanByWorkflow,
  onUpdateStickyTask,
} from 'redux/actions/Task';
import { pageSize } from 'shared/constants/AppConst';
import KanbanLoading from 'components/molecules/KanbanLoading';
import KanbanPaging from 'components/molecules/KanbanPaging';
import { APP_MESSAGE } from 'shared/constants/AppMessage';
import AppModalV3, { AppModalProps } from 'components/molecules/AppModalV3';

import AssignStaffInCharge from '../AssignEmployee';
import TaskModal from '../TaskModal';
import LaneHeader from './LaneHeader';
import BoardCard from './BoardCard';

import '@asseinfo/react-kanban/dist/styles.css';

type PropsType = {
  project: any;
  searchParams: any;
};

const KanbanDynamic = (props: PropsType) => {
  const { project, searchParams } = props;
  const { currentUser } = useSelector<AppState, AppState['auth']>(
    ({ auth }) => auth,
  );
  const { menuPermissions } = useSelector<AppState, AppState['auth']>(
    ({ auth }) => auth,
  );
  const permission: Array<string> = menuPermissions
    ? menuPermissions['tasks']
    : [];
  const [form] = Form.useForm();
  const { messages } = useIntl();
  const dispatch = useDispatch();

  const [loading, setLoading] = useState(false);
  const [isRefresh, setIsRefresh] = useState(false);
  const infoInitial = {
    type: ActionType.ADD,
    record: null,
    lanesInfo: null,
    action: () => {},
  };
  const [info, setInfo] = useState<any>(infoInitial);
  const [isOpenTaskModal, setIsOpenTaskModal] = useState(false);
  // App Modal
  const [modalProps, setModalProps] = useState<AppModalProps>({
    onClosable() {
      setModalProps((pre) => ({ ...pre, open: false }));
    },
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

  const getBoardDetail = useCallback(
    (data: any) => {
      const columns: Array<any> = data || [];
      const board = {
        columns: columns,
      };
      setColumnPaging(getColumnsPaging(columns));
      setColumnLoading(getColumnsLoading(columns));
      return board;
    },
    [getColumnsPaging, getColumnsLoading],
  );
  const fetchTasksKanban = async (params?: any) => {
    if (!project) return;
    const projectCode = project?.value;
    setLoading(true);
    const newSearchParams = {
      ...searchParams,
      ...params,
      page: 1,
      projectCode: projectCode,
      pageSize: pageSize.KANBAN,
    };
    const res: any = (await dispatch(onGetTasksKanban(newSearchParams))) ?? [];
    const board = getBoardDetail(res);
    setLoading(false);
    setBoardDetail(board);
  };

  useEffect(() => {
    fetchTasksKanban();
  }, [project, searchParams, isRefresh]);

  const handleChangeRank = useCallback(
    async (
      reqParams: any,
      boardDetail: any,
      currTotalElements: number,
      fromColumnId: string,
    ) => {
      setLoading(true);
      const res: any = await dispatch(onChangeRankModeKanbanIndex(reqParams));
      if (res) {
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
      const res: any = await dispatch(onUpdateStickyTask(reqParams));
      if (!res) {
        const newCard = {
          ...currCard,
          isSticky: isSticky,
        };
        const updatedBoard = changeCard(boardDetail, currCard.id, newCard);
        setBoardDetail(updatedBoard);
      }
    },
    [boardDetail],
  );

  const handleAction = useCallback(
    async (key: any, record: any, lanesInfo?: any) => {
      const newProject = project;
      switch (key) {
        case TaskAction.ADD: {
          const newInfo: any = {
            draftString: '',
            type: ActionType.ADD,
            action: () => {
              setIsOpenTaskModal(false);
              setIsRefresh((pre) => !pre);
            },
            record: null,
            lanesInfo: {
              ...lanesInfo,
              project: newProject,
            },
          };

          setInfo(newInfo);
          setIsOpenTaskModal(true);
          break;
        }
        case TaskAction.VIEW_DETAIL: {
          const shopCode = currentUser?.currentLoginShop?.id;
          const res: any = await dispatch(
            onCheckTaskAccess(record.code, null, shopCode),
          );
          if (res?.code == '200') {
            const info: any = {
              draftString: '',
              type: ActionType.VIEW,
              action: () => {
                setIsOpenTaskModal(false);
                setIsRefresh((pre) => !pre);
              },
              record: record,
            };
            setInfo(info);
            setIsOpenTaskModal(true);
          } else {
            message.error(res?.message || APP_MESSAGE.NO_ACCESS);
          }

          break;
        }
        case TaskAction.EDIT: {
          const shopCode = currentUser?.currentLoginShop?.id;
          const res: any = await dispatch(
            onCheckTaskAccess(record.code, null, shopCode),
          );
          if (res?.code == '200') {
            const info: any = {
              draftString: '',
              type: ActionType.EDIT,
              action: () => {
                setIsOpenTaskModal(false);
                setIsRefresh((pre) => !pre);
              },
              record: record,
            };
            setInfo(info);
            setIsOpenTaskModal(true);
          } else {
            message.error(res?.message || APP_MESSAGE.NO_ACCESS);
          }
          break;
        }
        case TaskAction.ADD_SUBTASKS: {
          // Add sub task
          const info: any = {
            draftString: '',
            type: ActionType.ADD,
            action: () => {
              setIsOpenTaskModal(false);
              setIsRefresh((pre) => !pre);
            },
            record: null,
            lanesInfo: lanesInfo,
          };
          setInfo(info);
          setIsOpenTaskModal(true);
          break;
        }
        case TaskAction.ASSIGN: {
          // Assign person to be in charge
          const modalProps: AppModalProps = {
            open: true,
            title: messages['common.assignPersonToBeAction'] as string,
            children: <AssignStaffInCharge form={form} record={record} />,
            okText: messages['common.agree'] as string,
            cancelText: messages['common.cancel'] as string,
            onCancel: () => {
              form.resetFields();
              setModalProps((pre) => ({ ...pre, open: false }));
            },
            onClosable: () => {
              form.resetFields();
              setModalProps((pre) => ({ ...pre, open: false }));
            },
            onOk: async () => {
              setModalProps((pre) => ({ ...pre, confirmLoading: true }));
              const { employees } = form.getFieldsValue();
              const assignees = employees?.map((code: any) => {
                return {
                  code: code,
                };
              });
              const reqParams = {
                code: record.code,
                assignees: assignees,
              };
              await dispatch(onAssginEmployee(reqParams));
              form.resetFields();
              setModalProps((pre) => ({
                ...pre,
                open: false,
                confirmLoading: false,
              }));
              setIsRefresh((pre) => !pre);
            },
          };
          setModalProps(modalProps);
          break;
        }
        case TaskAction.DELETE: {
          // Delete task
          const modalProps: AppModalProps = {
            open: true,
            title: 'Xác nhận',
            children: (
              <div>
                <span>
                  Bạn có chắc chắn muốn xóa công việc{' '}
                  <strong>{`${record?.code} - ${record?.name} `}</strong>không?
                </span>
                <div>
                  <strong>Lưu ý:</strong> Những công việc cấp nhỏ hơn công việc
                  hiện tại sẽ bị xóa theo.
                </div>
              </div>
            ),
            okText: messages['common.agree'] as string,
            cancelText: messages['common.cancel'] as string,

            onOk: async () => {
              setModalProps((pre) => ({ ...pre, confirmLoading: true }));
              await dispatch(onDeleteTask(record?.code));
              setModalProps((pre) => ({
                ...pre,
                open: false,
                confirmLoading: false,
              }));
              setIsRefresh((pre) => !pre);
            },
            onCancel: () => {
              setModalProps((pre) => ({ ...pre, open: false }));
            },
            onClosable: () => {
              setModalProps((pre) => ({ ...pre, open: false }));
            },
            disabled: false,
          };
          setModalProps(modalProps);
          break;
        }
      }
    },
    [project],
  );

  const handlePageChange = useCallback(
    async (page: number, currentColumn: string, isFooter?: boolean) => {
      const projectCode = project?.value;
      if (!isFooter) {
        setColumnLoading((pre) => ({ ...pre, [currentColumn]: true }));
      }
      const newSearchParams = {
        ...searchParams,
        projectCode: projectCode,
        status: currentColumn,
        page: page,
        pageSize: pageSize.KANBAN,
      };
      const res: any = await dispatch(
        onGetTasksKanbanByWorkflow(newSearchParams),
      );
      setLoading(false);
      if (res) {
        const { code: columnsId, elements: cards = [] } = res;
        const updatedColumns = (boardDetail?.columns || []).map((column) =>
          column.id === columnsId
            ? { ...column, totalElements: res?.total, cards, loading: false }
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
    [boardDetail, searchParams],
  );

  const handleDragCardEnd = useCallback(
    (card, source, destination) => {
      const fromColumnId = source?.fromColumnId;
      const toColumnId = destination?.toColumnId;
      const index = destination?.toPosition;
      const reqParams = {
        code: card.code,
        workflowStatus: toColumnId,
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
      setBoardDetail(newBoard);
      if (fromColumnId !== toColumnId)
        handleChangeRank(
          reqParams,
          boardDetail,
          currTotalElements,
          fromColumnId,
        );
    },
    [boardDetail],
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
          ReactDOM.render(paging, kanban); // eslint-disable-line react/no-deprecated
        } else {
          reactKanbanColumn.classList.remove('react-kanban-column-paging');
        }
      });
    }
  }, [boardDetail]);

  return (
    <div>
      {loading && <AppLoader style={{ zIndex: 999 }} />}
      {loading && !boardDetail && <KanbanLoading laneNumber={5} />}
      {boardDetail && (
        <Board
          renderCard={(card) => {
            return (
              <BoardCard
                permission={permission}
                card={card}
                handleAction={handleAction}
                handleUpdateStickyTask={handleUpdateStickyTask}
              />
            );
          }}
          renderColumnHeader={(column) => {
            const columnId = column?.id;
            const loading = columnLoading[columnId];
            return (
              <LaneHeader
                permission={permission}
                loading={loading}
                column={column}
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
      <TaskModal
        info={info}
        isOpen={isOpenTaskModal}
        setIsOpen={setIsOpenTaskModal}
      />
      <AppModalV3 width={modalProps?.width} {...modalProps} />
    </div>
  );
};

export default KanbanDynamic;
