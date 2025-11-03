import { AppState } from '@auth0/auth0-react';
import IntlMessages from '@crema/utility/IntlMessages';
import { Avatar, Col, Image, Row } from 'antd';
import AppButton from 'components/atoms/AppButton';
import AppCard from 'components/atoms/AppCard';
import AppCheckbox from 'components/atoms/AppCheckbox';
import AppParagraph from 'components/atoms/AppPharagraph';
import AppText from 'components/atoms/AppText';
import AppModalV3, { AppModalProps } from 'components/molecules/AppModalV3';
import RowDisplay from 'components/molecules/RowDisplay';
import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  APPROVE_STATUS,
  INVITEMODE,
  onApproveInvite,
} from 'redux/actions/EnterpriseMembers';
import EmptyAvatar from 'assets/profile/empty-avatar.svg';
import Success from 'assets/enterprise-member/susscess.svg';
import { InviteInfoType } from '..';
import { usePreRenderActions } from '@crema/utility/PreRenderProvider';

export const CardInfo = ({ item }: { item: any }) => {
  return (
    <AppCard
      style={{
        background: '#F5F5F5',
        borderRadius: '8px',
        padding: '8px',
      }}
      styles={{
        body: {
          padding: '0px',
        },
      }}
    >
      <Row justify="center" align="middle" gutter={[8, 8]}>
        <Avatar src={item?.avatar ?? EmptyAvatar.src} size={100} />
        <Col xs={24} style={{ textAlign: 'center' }}>
          <AppText strong ellipsis>
            {item?.name}
          </AppText>
        </Col>
        <Col xs={24}>
          <RowDisplay labelId="common.tax" valueId={item?.tax} />
        </Col>
        <Col xs={24}>
          <RowDisplay labelId="common.phone" valueId={item?.phone} />
        </Col>
        <Col xs={24}>
          <RowDisplay labelId="common.email" valueId={item?.email} />
        </Col>
      </Row>
    </AppCard>
  );
};

export const Susscess = ({ item }: { item: any }) => {
  return (
    <Row
      gutter={[8, 16]}
      style={{
        justifyContent: 'center',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
      }}
    >
      <Col>
        <Image src={Success.src} preview={false} height={120} width={165} />
      </Col>
      <Col>
        <Row gutter={[0, 4]}>
          <Col style={{ textAlign: 'center' }} xs={24}>
            <AppText strong style={{ fontSize: '16px' }}>
              Chào bạn
            </AppText>
          </Col>
          <Col style={{ textAlign: 'center' }} xs={24}>
            <AppText type="secondary">
              {`Bạn đã trở thành thành viên tại vào lúc ${item?.registerDate}`}
            </AppText>
          </Col>
        </Row>
      </Col>
      <Col>
        <CardInfo item={item} />
      </Col>
    </Row>
  );
};

type ConfirmInviteProps = {
  info: InviteInfoType;
  handleAfterSubmit: (activeKey: INVITEMODE) => void;
};
const ConfirmInvite = (props: ConfirmInviteProps) => {
  const dispatch = useDispatch();
  const { categories, configurations } = useSelector<
    AppState,
    AppState['category']
  >(({ category }) => category);
  const { currentUser } = useSelector<AppState, AppState['auth']>(
    ({ auth }) => auth,
  );
  const employeeTermsOfUsageUrl =
    configurations?.urlCRMConfig?.employeeTermsOfUsageUrl;
  const { info, handleAfterSubmit } = props;
  const { getsetWorkspaces } = usePreRenderActions();
  const { item, type } = info;
  const [disabled, setDisabled] = useState(true);
  const [open, setOpen] = useState(false);
  const [modalProps, setModalProps] = useState<AppModalProps>({
    title: '',
    footer: null,
    onOk: () => {},
  });

  const handleReject = () => {
    setModalProps({
      title: (
        <AppText strong>
          <IntlMessages id="common.submit" />
        </AppText>
      ),
      children: (
        <AppText>
          {`Bạn có chắc chắn muốn từ chối lời mời doanh nghiệp `}
          <AppText strong>{item?.name}</AppText>
          {` này không?`}
        </AppText>
      ),
      onCancel: async () => {
        setOpen(false);
      },
      onClosable: () => {
        setOpen(false);
      },
      onOk: async () => {
        setModalProps((prev) => ({ ...prev, confirmLoading: true }));
        const reqParams = {
          id: item?.employeeInCharge?.id,
          status: APPROVE_STATUS.REJECTED,
        };
        await dispatch(onApproveInvite(reqParams));
        setModalProps((prev) => ({ ...prev, confirmLoading: false }));
        setOpen(false);
        handleAfterSubmit(INVITEMODE.INVITE);
      },
      okText: <IntlMessages id="common.agree" />,
      cancelText: <IntlMessages id="common.cancel" />,
    });
    setOpen(true);
  };
  return type == INVITEMODE.MEMBERS ? (
    <Susscess item={item} />
  ) : (
    <Row gutter={[8, 16]}>
      <AppModalV3 {...modalProps} zIndex={9999} open={open} />
      <Col xs={24}>
        <AppText>
          Xin chào
          <span style={{ fontWeight: '500' }}>{` ${item?.name}`}</span>,
        </AppText>
      </Col>
      <Col xs={24}>
        <AppParagraph strong>
          {item?.name}
          <AppText> đã mời bạn trở thành tài khoản nhân viên. </AppText>
        </AppParagraph>
      </Col>
      <Col xs={24}>
        <CardInfo item={item} />
      </Col>
      <Col xs={24}>
        <AppCheckbox
          onChange={(e) => {
            setDisabled(!e.target.checked);
          }}
        >
          Tôi xác nhận đã đọc và đồng ý với điều khoản của{' '}
          <a type="link" href={employeeTermsOfUsageUrl} target="_blank">
            Quy định sử dụng tài khoản thành viên.
          </a>
        </AppCheckbox>
      </Col>
      <Col xs={24}>
        <Row gutter={[8, 8]} justify="space-between">
          <Col xs={12}>
            <AppButton
              type="default"
              style={{ width: '100%' }}
              onClick={handleReject}
            >
              <IntlMessages id="common.reject" />
            </AppButton>
          </Col>
          <Col xs={12}>
            <AppButton
              type="primary"
              style={{ width: '100%' }}
              disabled={disabled}
              onClick={async () => {
                const reqParams = {
                  id: item?.employeeInCharge?.id,
                  status: APPROVE_STATUS.APPROVED,
                };
                const res: any = await dispatch(onApproveInvite(reqParams));
                if (res) {
                  getsetWorkspaces();
                  handleAfterSubmit(INVITEMODE.MEMBERS);
                }
              }}
            >
              <IntlMessages id="common.agree" />
            </AppButton>
          </Col>
        </Row>
      </Col>
    </Row>
  );
};

export default ConfirmInvite;
