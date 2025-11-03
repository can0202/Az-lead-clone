import { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { message, Tooltip } from 'antd';
import { useIntl } from 'react-intl';

import AppButton from 'components/atoms/AppButton';
import { UpdateFieldTaskAction } from 'shared/constants/AppVariables';
import {
  onCheckTaskAccess,
  onGetTasksDetail,
  onUpdateTaskField,
} from 'redux/actions/Task';
import AppTitleLable from 'components/atoms/AppTitleLable';
import { getUrlFromEditorHtml } from 'utils/StringHelper';
import AppText from 'components/atoms/AppText';
import { APIResponse } from 'types/models/Common';
import { APP_MESSAGE } from 'shared/constants/AppMessage';
import { AppModalProps } from 'components/molecules/AppModalV3';

import ChildTask from './ChildTask';
import GeneralInformation from './GeneralInformation';
import ActivitiesTabs from './ActivitiesTabs';
import WorkPerform from '../TaskViewDetail/WorkPerform';

const useTaskViewDetail = (
  record: any,
  setModalInfo?: any,
  setHasAction?: (data: boolean) => void,
) => {
  const dispatch = useDispatch();
  const { messages } = useIntl();

  const [modalProps, setModalProps] = useState<AppModalProps>({
    open: false,
    title: messages['common.information'] as string,
    onOk: () => {
      setModalProps((prev) => ({ ...prev, open: false }));
    },
    onCancel: () => {
      setModalProps((prev) => ({ ...prev, open: false }));
    },
    onClosable: () => {
      setModalProps((prev) => ({ ...prev, open: false }));
    },
    okText: messages['common.agree'] as string,
    cancelText: messages['common.cancel'] as string,
    children:
      'Bạn có chắc chắn muốn xóa mình ra khỏi thông tin thực hiện công việc? Sau khi xác nhận bạn có thể không thao tác được công việc này.',
  });
  const [res, setRes] = useState<APIResponse>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [detailInfo, setDetailInfo] = useState<any>(null);

  const fetchTaskDetails = async (code: string) => {
    if (!code) {
      setDetailInfo(null);
      return;
    }
    setIsLoading(true);
    const res: any = await dispatch(onGetTasksDetail(code));

    const data = res?.data;
    setRes(res);
    setDetailInfo(data);
    setTimeout(() => {
      setIsLoading(false);
    }, 150);
  };

  useEffect(() => {
    const code = record?.code;
    fetchTaskDetails(code);
  }, [record]);

  const handleUpdateTaskField = async (
    fieldValue: any,
    fieldKey: UpdateFieldTaskAction,
    fileAttachments?: Array<any>,
  ) => {
    const reqParams = {
      code: detailInfo?.code,
      fieldKey: fieldKey,
      fieldValue: fieldValue,
      fileAttachments: fileAttachments?.map((url: any) => ({ url: url })),
    };

    const res: any = await dispatch(onUpdateTaskField(reqParams));
    if (
      itemsBreadcrumb?.length > 1 &&
      res &&
      fieldKey == UpdateFieldTaskAction.NAME
    ) {
      const newBreadcrumb: Array<any> = itemsBreadcrumb.slice(0, -1);
      const breadcrumb = {
        title: <span>{fieldValue}</span>,
      };
      newBreadcrumb.push(breadcrumb);
      setItemsBreadcrumb(newBreadcrumb);
    }
    setHasAction?.(true);
    return res;
  };

  const handleUpdateDescription = async (value: string) => {
    const fieldValue = value;
    const editorUrls = getUrlFromEditorHtml(fieldValue);
    const fieldKey = UpdateFieldTaskAction.DESCRIPTION;
    const res: any = await handleUpdateTaskField(
      fieldValue,
      fieldKey,
      editorUrls,
    );
    setHasAction?.(true);
    return res;
  };

  const [itemsCollapse, setItemsCollapse] = useState<any>([]);
  const [itemsCollapseRight, setItemsCollapseRight] = useState<any>([]);

  const [itemsBreadcrumb, setItemsBreadcrumb] = useState<Array<any>>([]);

  const handleClickParentTask = async (item: any) => {
    const accessUrl = detailInfo?.accessUrl;
    const p = accessUrl.split('p=')[1] ?? '';
    const code = item?.code;
    const res: any = await dispatch(onCheckTaskAccess(code, p));
    if (res?.code == '200') {
      fetchTaskDetails(code);
    } else {
      message.error(res?.message || APP_MESSAGE.NO_ACCESS);
    }
  };

  const handleSetBreadcrumb = (taskReferences: Array<any>) => {
    const lastIndex = taskReferences?.length - 1;
    taskReferences?.map((item: any, index: any) => {
      let breadcrumb: any;
      if (index === lastIndex) {
        breadcrumb = {
          title: (
            <Tooltip title={item?.name}>
              <span>{item?.name}</span>
            </Tooltip>
          ),
          key: item?.code,
        };
      } else {
        breadcrumb = {
          title: (
            <AppButton
              type="link"
              onClick={() => {
                handleClickParentTask(item);
              }}
            >
              <Tooltip title={item?.name}>
                <AppText ellipsis style={{ maxWidth: '300px' }}>
                  {item?.name}
                </AppText>
              </Tooltip>
            </AppButton>
          ),
          key: item?.code,
        };
      }
      itemsBreadcrumb?.push(breadcrumb);
    });
    setItemsBreadcrumb(taskReferences.length > 1 ? itemsBreadcrumb : []);
  };

  useEffect(() => {
    if (detailInfo) {
      const taskReferences: Array<any> = detailInfo?.taskReferences || [];
      handleSetBreadcrumb(taskReferences);
      const itemsCollapse = [
        {
          key: '1',
          label: 'I. Thông tin chung',
          children: (
            <>
              <GeneralInformation
                detailInfo={detailInfo}
                handleUpdateDescription={handleUpdateDescription}
                setHasAction={setHasAction}
                handleSetBreadcrumb={handleSetBreadcrumb}
                itemsBreadcrumb={itemsBreadcrumb}
                setItemsBreadcrumb={setItemsBreadcrumb}
              />
            </>
          ),
        },
        {
          key: '2',
          label: 'II. Công việc con',
          children: (
            <>
              <ChildTask
                record={detailInfo}
                activeValue="1"
                fetchTaskDetails={fetchTaskDetails}
                setModalInfo={setModalInfo}
              />
            </>
          ),
        },
      ];
      setItemsCollapse(itemsCollapse);

      const itemsCollapseRight = [
        {
          key: '3',
          label: 'III. Thực hiện công việc',
          children: (
            <>
              <WorkPerform detailInfo={detailInfo} />
            </>
          ),
        },
        {
          key: '4',
          label: 'IV. Hoạt động',
          children: <ActivitiesTabs record={detailInfo} />,
        },
      ];

      const link = `${detailInfo.accessUrl ?? ''}`;
      setItemsCollapseRight(itemsCollapseRight);
      setModalInfo?.((pre) => {
        return {
          ...pre,
          title: (
            <AppTitleLable
              title={'Thông tin công việc'}
              recordTitle={detailInfo?.code}
              link={link}
            />
          ),
        };
      });
    }
  }, [detailInfo]);

  return {
    res,
    isLoading,
    itemsCollapse,
    itemsCollapseRight,
    itemsBreadcrumb,
    modalProps,
  };
};

export default useTaskViewDetail;
