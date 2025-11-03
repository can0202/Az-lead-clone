import AppDrawer, { AppDrawerProps } from 'components/molecules/AppDrawer';
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import EnterpriseTabs from './EnterpriseTabs';
import ConfirmInvite from './ConfirmInvite';
import {
  INVITEMODE,
  onGetShopCooperatedDetail,
  onSetEnterpriseMemberDrawerInfo,
} from 'redux/actions/EnterpriseMembers';
import { Col, Image, Row } from 'antd';
import BackIcon from 'assets/icon/back.svg';
import AppText from 'components/atoms/AppText';
import { AppState } from '@auth0/auth0-react';
type EnterpriseMembersDrawerProps = {
  drawerOpen: boolean;
  setDrawerOpen: (open: boolean) => void;
};

export type InviteInfoType = {
  item: any;
  type: INVITEMODE | '';
};
const EnterpriseMembersDrawer = (props: EnterpriseMembersDrawerProps) => {
  const dispatch = useDispatch();

  const { enterpriseMemberDrawerInfo } = useSelector<
    AppState,
    AppState['enterpriseMember']
  >(({ enterpriseMember }) => enterpriseMember);
  const [inviteInfo, setInviteInfo] = useState<InviteInfoType>({
    item: null,
    type: '',
  });
  const [activeKey, setActiveKey] = useState<INVITEMODE>(INVITEMODE.INVITE);
  const [showInvite, setShowInvite] = useState(false);
  const { drawerOpen, setDrawerOpen } = props;
  const [drawerProps, setDrawerProps] = useState<AppDrawerProps>({
    footer: null,
  });

  const handleShowInvite = (info: InviteInfoType) => {
    setShowInvite(true);
    setInviteInfo(info);
    setDrawerProps((pre) => ({
      ...drawerProps,
      title: (
        <Row justify="space-between" align="middle" gutter={[8, 8]}>
          <Col flex={'20px'}>
            <Image
              style={{ cursor: 'pointer', marginTop: -2 }}
              src={BackIcon.src}
              preview={false}
              height={20}
              width={20}
              onClick={() => handleAfterSubmit(INVITEMODE.INVITE)}
            ></Image>
          </Col>
          <Col flex={'auto'}>
            <AppText strong style={{ fontSize: '16px' }}>
              Thành viên doanh nghiệp
            </AppText>
          </Col>
        </Row>
      ),
      footer: null,
    }));
  };

  const handleAfterSubmit = (activeKey: INVITEMODE) => {
    setDrawerProps((pre) => ({
      ...pre,
      title: 'Thành viên doanh nghiệp',
    }));
    setShowInvite(false);
    setActiveKey(activeKey);
  };

  const fetchShopCooperatedDetail = async (code: string) => {
    const res: any = await dispatch(onGetShopCooperatedDetail(code));
    const statusCode = res?.status?.code;
    if (statusCode == '2') {
      const info = {
        item: res.shop,
        type: INVITEMODE.INVITE,
      };
      setShowInvite(true);
      setInviteInfo(info);
      setDrawerProps((pre) => ({
        ...drawerProps,
        title: (
          <Row justify="space-between" align="middle" gutter={[8, 8]}>
            <Col flex={'20px'}>
              <Image
                style={{ cursor: 'pointer', marginTop: -2 }}
                src={BackIcon.src}
                preview={false}
                height={20}
                width={20}
                onClick={() => handleAfterSubmit(INVITEMODE.INVITE)}
              ></Image>
            </Col>
            <Col flex={'auto'}>
              <AppText strong style={{ fontSize: '16px' }}>
                Lời mời
              </AppText>
            </Col>
          </Row>
        ),
        footer: null,
      }));
    }

    setDrawerOpen(true);
  };

  // useEffect(() => {
  //   if (enterpriseMemberDrawerInfo) {
  //     const detailCode = enterpriseMemberDrawerInfo?.detailCode;
  //     fetchShopCooperatedDetail(detailCode);
  //     dispatch(onSetEnterpriseMemberDrawerInfo(null));
  //   }
  // }, [enterpriseMemberDrawerInfo]);

  return (
    <AppDrawer
      title="Thành viên doanh nghiệp"
      drawerOpen={drawerOpen}
      setDrawerOpen={setDrawerOpen}
      {...drawerProps}
      destroyOnClose
      width={500}
      onClose={() => handleAfterSubmit(INVITEMODE.INVITE)}
    >
      {showInvite ? (
        <ConfirmInvite
          info={inviteInfo}
          handleAfterSubmit={handleAfterSubmit}
        />
      ) : (
        <EnterpriseTabs
          activeKey={activeKey}
          setActiveKey={setActiveKey}
          handleShowInvite={handleShowInvite}
        />
      )}
    </AppDrawer>
  );
};
export default EnterpriseMembersDrawer;
