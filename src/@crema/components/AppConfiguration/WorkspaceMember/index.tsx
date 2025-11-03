import { FormInstance, Tabs, TabsProps } from 'antd';
import { AppConfigType } from '../types';
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useIntl } from 'react-intl';
import AppModalV3, { AppModalProps } from 'components/molecules/AppModalV3';
import AppLoader from '@crema/components/AppLoader';

import Invitation from './Invitation';
import Enterprise from './Enterprise';
import {
  APPROVE_STATUS,
  INVITEMODE,
  onApproveInvite,
  onGetShopCooperated,
  onGetShopCooperatedDetail,
  onSetEnterpriseMemberDrawerInfo,
} from 'redux/actions/EnterpriseMembers';
import './styles.scss';
import IntlMessages from '@crema/utility/IntlMessages';
import { SHOW_MESSAGE } from 'types/actions/Common.action';
import { AppState } from 'redux/store';
import AppTypo from 'components/atoms/AppTypo';
type WorkspaceMemberProps = {
  form: FormInstance;
  activeKey: AppConfigType;
};

const WorkspaceMember = (props: WorkspaceMemberProps) => {
  const dispatch = useDispatch();
  const { messages } = useIntl();
  const { form, activeKey } = props;
  const [modalProps, setModalProps] = useState<AppModalProps>({
    open: false,
    onOk: () => {
      setModalProps((prev) => ({ ...prev, open: false }));
    },
    onCancel: () => {
      setModalProps((prev) => ({ ...prev, open: false }));
    },
    onClosable: () => {
      setModalProps((prev) => ({ ...prev, open: false }));
    },
    width: '480px',
  });
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<INVITEMODE>(INVITEMODE.INVITE);
  const [dataMember, setDataMember] = useState<any>([]);
  const [dataCooperatedDetail, setCooperatedMember] = useState<any>(null);
  const { enterpriseMemberDrawerInfo } = useSelector<
    AppState,
    AppState['enterpriseMember']
  >(({ enterpriseMember }) => enterpriseMember);

  useEffect(() => {
    if (activeKey !== AppConfigType.WORKSPACE_MEMBER) {
      return;
    }
  }, [activeKey]);

  const fetchGetShopCooperated = async (inviteMode: INVITEMODE) => {
    setLoading(true);
    const res: any = await dispatch(onGetShopCooperated(inviteMode));
    setDataMember(res);
    setLoading(false);
  };

  const fetchGetShopCooperatedDetail = async (code: string) => {
    const res: any = await dispatch(onGetShopCooperatedDetail(code));
    setCooperatedMember(res);
  };

  useEffect(() => {
    fetchGetShopCooperated(activeTab);
  }, [activeTab]);

  useEffect(() => {
    if (enterpriseMemberDrawerInfo) {
      setActiveTab(enterpriseMemberDrawerInfo?.type);
      const detailCode = enterpriseMemberDrawerInfo?.detailCode;
      fetchGetShopCooperatedDetail(detailCode);
      dispatch(onSetEnterpriseMemberDrawerInfo(null));
    }
  }, [enterpriseMemberDrawerInfo]);

  const onChange = (key: any) => {
    setActiveTab(key);
  };

  const handleCancelInvite = (item: any) => {
    setModalProps((prev) => ({
      ...prev,
      open: true,
      title: 'Xác nhận',
      children: (
        <AppTypo variant="p-md-reg">
          Bạn có chắc chắn muốn từ chối lời mời doanh nghiệp <b>{item?.name}</b>{' '}
          này không?
        </AppTypo>
      ),
      okText: <IntlMessages id="common.agree" />,
      cancelText: <IntlMessages id="common.cancel" />,
      onOk: async () => {
        const reqParams = {
          id: item?.employeeInCharge?.id,
          status: APPROVE_STATUS.REJECTED,
        };
        const res: any = await dispatch(onApproveInvite(reqParams));
        if (res?.data?.code === 200) {
          setModalProps((prev) => ({ ...prev, open: false }));
          const toastProps = {
            type: 'success',
            message: 'Thông báo',
            description: res?.data?.message,
          };
          dispatch({ type: SHOW_MESSAGE, payload: toastProps });
          fetchGetShopCooperated(INVITEMODE.INVITE);
        }
      },
    }));
  };

  const handleSubmitInvite = async (item: any) => {
    const reqParams = {
      id: item?.employeeInCharge?.id,
      status: APPROVE_STATUS.APPROVED,
    };
    const res: any = await dispatch(onApproveInvite(reqParams));

    if (res?.data?.code === 200) {
      const toastProps = {
        type: 'success',
        message: 'Thông báo',
        description: res?.data?.message,
      };
      dispatch({ type: SHOW_MESSAGE, payload: toastProps });
      fetchGetShopCooperated(INVITEMODE.INVITE);
    }
  };

  const items: TabsProps['items'] = [
    {
      key: '1',
      label: (
        <>
          {messages['common.invite'] as string}{' '}
          <span className="number">{dataMember?.totalInvites || 0}</span>
        </>
      ),
      children:
        loading && activeTab === '1' ? (
          <AppLoader />
        ) : (
          <Invitation
            dataMember={dataMember}
            dataCooperatedDetail={dataCooperatedDetail}
            handleSubmitInvite={handleSubmitInvite}
            handleCancelInvite={handleCancelInvite}
          />
        ),
    },
    {
      key: '0',
      label: (
        <>
          {messages['common.workspaceMember'] as string}{' '}
          <span className="number">{dataMember?.totalCooperate || 0}</span>
        </>
      ),
      children:
        loading && activeTab === '0' ? (
          <AppLoader />
        ) : (
          <Enterprise
            dataMember={dataMember}
            dataCooperatedDetail={dataCooperatedDetail}
          />
        ),
    },
  ];

  return (
    <>
      <Tabs
        defaultActiveKey={activeTab}
        items={items}
        onChange={onChange}
        className="tab_info tab_workspace"
        destroyInactiveTabPane={true}
      />
      <AppModalV3 {...modalProps} />
    </>
  );
};
export default WorkspaceMember;
