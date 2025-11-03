import { Col, Row, Input, Rate } from 'antd';
import React, { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { useIntl } from 'react-intl';

import IntlMessages from '@crema/utility/IntlMessages';
import { onGetEmployeeDetail } from 'redux/actions/Employees';
import RowDividerDisplay from 'components/molecules/RowDividerDisplay';
import AppTable from 'components/atoms/AppTable';
import AppLoader from '@crema/components/AppLoader';
import FileAttachmentDisplay from 'components/molecules/FileAttachmentsDisplay';
import { AttachmentType } from 'shared/constants/AppVariables';
import AppModalV3, { AppModalProps } from 'components/molecules/AppModalV3';
import useCountDown from 'hook/useCountDown';
import { onResendVerifyOTP, onVerifyOTP } from 'redux/actions/Auth';
import { SHOW_MESSAGE } from 'types/actions/Common.action';
import { VerifyType } from 'types/models/Common';
import AvatarCardDetailInfo from 'components/molecules/AvatarCardDetailInfo';
import useResize from 'hook/useResize';

import styles from './style.module.scss';
import { EmployeeViewDetailTabs } from '..';

type PropsTypes = {
  record: any;
  activeValue: string;
};

const ContentTab1 = (props: PropsTypes) => {
  const { messages } = useIntl();
  const dispatch = useDispatch();
  const isMobile = useResize(767);
  const [loading, setLoading] = useState(false);
  const { record, activeValue } = props;
  const [employee, setEmployee] = useState<any>(null);
  const [dataSource, setDataSource] = useState<Array<any>>([]);
  const [avatar, setAvatar] = useState<any>(null);
  const [attachments, setAttachments] = useState<Array<any>>([]);
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);
  const [modalProps, setModalProps] = useState<AppModalProps>({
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
    disabled: true,
  });
  const [otpCode, setOtpCode] = useState('');
  const { seconds, isCounting, startCountDown } = useCountDown(60);
  const [verifyType, setVerifyType] = useState<number>(VerifyType.PHONE);

  useEffect(() => {
    const handleResize = () => {
      setWindowWidth(window.innerWidth); // Update state to force re-render
    };

    window.addEventListener('resize', handleResize); // Listen to window resize events

    return () => {
      window.removeEventListener('resize', handleResize); // Clean up listener on unmount
    };
  }, []);

  useEffect(() => {
    if (activeValue === EmployeeViewDetailTabs.general_info) {
      const dataSource: any = [];
      const fetchEmployeeDetails = async (employeeCode: string) => {
        if (!employeeCode) return;
        setLoading(true);
        const res: any = await dispatch(onGetEmployeeDetail(employeeCode));
        const fileAttachments = res?.fileAttachments || [];
        const avatar: any = fileAttachments?.find(
          (item: any) => item?.type == AttachmentType.AVATAR_EMPLOYEE,
        );
        const attachments: Array<any> = fileAttachments?.filter(
          (item: any) => item?.type != AttachmentType.AVATAR_EMPLOYEE,
        );

        res?.workSpaces?.forEach((item: any, index: any) => {
          dataSource.push({
            ...item,
            key: index,
            index: index + 1,
            department: item?.department?.name,
            position: item?.position?.name,
            id: index + 1,
          });
        });

        setAvatar(avatar?.url);
        setAttachments(attachments);
        setDataSource(dataSource);
        setEmployee(res);
        setLoading(false);
      };
      fetchEmployeeDetails(record?.code);
    }
  }, [activeValue]);

  const columns: any = [
    {
      title: 'STT',
      dataIndex: 'index',
      width: 80,
      align: 'center',
    },
    {
      title: 'Phòng ban',
      dataIndex: 'department',
      width: 150,
    },
    {
      title: 'Chức danh ',
      dataIndex: 'position',
      width: 150,
    },
    {
      index: '3',
      title: messages['common.isHostDepartment'] as string,
      dataIndex: 'isHostDepartment',
      align: 'center',
      width: 100,
      ellipsis: {
        showTitle: false,
      },
      editable: true,
      render: (_: any, record: any) => {
        const isHostDepartment = record?.isHostDepartment;
        return (
          isHostDepartment && (
            <div style={{ textAlign: 'center' }}>
              <Rate count={1} value={1} style={{ color: '#316585' }} />
            </div>
          )
        );
      },
    },
  ];

  const handleResendOTP = async (type: number) => {
    let payload: any;
    if (type === VerifyType.PHONE) {
      payload = { object: employee?.phone, type: VerifyType.PHONE };
    } else if (type === VerifyType.EMAIL) {
      payload = { object: employee?.email, type: VerifyType.EMAIL };
    }
    const res: any = await dispatch(onResendVerifyOTP(payload));
    if (res) {
      startCountDown();
    }
  };

  const handleSubmitOTP = async () => {
    let payload: any;
    if (verifyType === VerifyType.PHONE) {
      payload = {
        object: employee?.phone,
        type: VerifyType.PHONE,
        otpValue: otpCode.toString(),
      };
    } else if (verifyType === VerifyType.EMAIL) {
      payload = {
        object: employee?.email,
        type: VerifyType.EMAIL,
        otpValue: otpCode.toString(),
      };
    }

    handleChangeModalProps({ confirmLoading: true });

    const res: any = await dispatch(onVerifyOTP(payload));
    if (res) {
      const toastProps = {
        type: 'success',
        message: messages['common.notifications'],
        description: `Xác thực ${verifyType === VerifyType.PHONE ? 'số điện thoại' : 'email'} thành công!`,
      };
      dispatch({ type: SHOW_MESSAGE, payload: toastProps });
      const res: any = await dispatch(onGetEmployeeDetail(record?.code));
      setEmployee(res);
    }
    handleChangeModalProps({
      open: res ? false : true,
      confirmLoading: false,
      disabled: false,
    });
    setOtpCode('');
  };

  const handleChangeModalProps = (values: AppModalProps) => {
    setModalProps((pre) => ({ ...pre, ...values }));
  };

  const handleClick = (type: number) => {
    setOtpCode('');
    setVerifyType(type);
    setModalProps({
      open: true,
      title: messages['common.enterOTP'] as string,
      okText: messages['common.submit'] as string,
      cancelText: null,
      onClosable: () => {
        handleChangeModalProps({ open: false });
      },
      disabled: true,
    });
    handleResendOTP(type);
  };

  return (
    <>
      {loading && <AppLoader />}
      <AppModalV3 {...modalProps} onOk={handleSubmitOTP}>
        <Row gutter={[0, 16]} className={styles.otp_form}>
          <Col xs={24} style={{ textAlign: 'left' }}>
            <p>
              Mã OTP được gửi đến{' '}
              {verifyType === VerifyType.PHONE ? (
                <>
                  số điện thoại <strong>{employee?.phone}</strong>
                </>
              ) : (
                <>
                  email <strong>{employee?.email}</strong>
                </>
              )}
            </p>
          </Col>
          <Col xs={24} style={{ textAlign: 'center' }}>
            <Input.OTP
              variant="filled"
              onInput={(e) => {
                if (e && e.length === 6) {
                  setModalProps((prev) => ({ ...prev, disabled: false }));
                } else {
                  setModalProps((prev) => ({ ...prev, disabled: true }));
                }
              }}
              onChange={(e) => setOtpCode(e)}
            />
          </Col>
          <Col xs={24}>
            <div className="info__login">
              <p>{messages['common.receiveOTP'] as string}</p>
              <p
                className="link-otp"
                onClick={() => !isCounting && handleResendOTP(verifyType)}
              >
                {isCounting
                  ? `00:${seconds.toString().padStart(2, '0')}`
                  : (messages['common.resend'] as string)}
              </p>
            </div>
          </Col>
        </Row>
      </AppModalV3>
      <Row
        gutter={[0, 24]}
        style={{
          overflow: 'auto',
          overflowX: 'hidden',
          paddingRight: 8,
          height: '100%',
        }}
      >
        <Col xs={24}>
          <AvatarCardDetailInfo
            employee={employee}
            avatar={avatar}
            handleClick={handleClick}
          />
        </Col>
        <Col xs={24}>
          <Row gutter={[12, 12]}>
            <Col xs={24} md={12}>
              <RowDividerDisplay
                labelId="common.username"
                valueId={employee?.userName}
              />
            </Col>
            <Col xs={24} md={12}>
              <RowDividerDisplay
                labelId="common.gender"
                valueId={employee?.gender?.name}
              />
            </Col>
            <Col xs={24} md={12}>
              <RowDividerDisplay
                labelId="common.dateOfBirth"
                valueId={employee?.birthday}
              />
            </Col>
            <Col xs={24} md={12}>
              <RowDividerDisplay
                labelId="common.laborContract"
                valueId={employee?.labourContract?.name}
              />
            </Col>
            <Col xs={24} md={12}>
              <RowDividerDisplay
                labelId="common.province"
                valueId={employee?.province?.name}
              />
            </Col>
            <Col xs={24} md={12}>
              <RowDividerDisplay
                labelId="common.district"
                valueId={employee?.district?.name}
              />
            </Col>
            <Col xs={24} md={12}>
              <RowDividerDisplay
                labelId="common.wards"
                valueId={employee?.wards?.name}
              />
            </Col>
            <Col xs={24} md={12}>
              <RowDividerDisplay
                labelId="common.streetFull"
                valueId={employee?.street}
              />
            </Col>
            <Col xs={24} md={12}>
              <RowDividerDisplay
                labelId="common.lastAccessTime"
                valueId={employee?.lastAccessTime}
              />
            </Col>
          </Row>
        </Col>
        <Col xs={24}>
          <FileAttachmentDisplay fileAttachments={attachments} />
        </Col>
        <Col xs={24}>
          <AppTable
            total={dataSource?.length}
            columns={columns}
            dataSource={dataSource}
            pagination={false}
            isFullScreen={false}
            scroll={{
              x: 'max-content',
              y: isMobile ? 'calc(-325px + 100vh)' : 'calc(-720px + 100vh)',
            }}
            leftToolbarAppend={
              <span style={{ fontWeight: 500 }}>
                <IntlMessages id="common.positionDetail" />
              </span>
            }
            showResult={false}
            className={styles.employee_detail_table}
          />
        </Col>
      </Row>
    </>
  );
};

export default ContentTab1;
