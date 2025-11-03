import React, { memo, useCallback, useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { AppState } from '@auth0/auth0-react';
import EmptyAvatar from 'assets/profile/empty-avatar.svg';
import { Avatar, Col, Dropdown, Flex, Image, Row, Tooltip } from 'antd';
import type { MenuProps } from 'antd';
import styles from './style.module.scss';
import SwitchModal, { SwitchMode } from 'components/organism/Home/SwitchModal';
import AppControlAction from 'components/atoms/AppControlAction';
import EnterpriseMembersDrawer from './EnterpriseMembersDrawer';
import { loadState } from 'utils/LocalStore';
import { onDeleteDevice } from 'redux/actions/Notification';
import { onLogout } from 'redux/actions/Auth';
import AppTypo from 'components/atoms/AppTypo';
import AvatarRender, {
  getLastWordInitial,
} from 'components/molecules/AvatarRender';
import AppButton from 'components/atoms/AppButton';
import AppModalV3, { AppModalProps } from 'components/molecules/AppModalV3';
import CardWorkspace from '../CardWorkspace';
import { useIntl } from 'react-intl';

const UserInfo: React.FC = () => {
  const { currentUser, workspaces, roles, refreshToken } = useSelector<
    AppState,
    AppState['auth']
  >(({ auth }) => auth);
  const dispatch = useDispatch();
  const { messages } = useIntl();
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
  });

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [mode, setMode] = useState(null);
  const [isOpenSwitchModal, setIsOpenSwitchModal] = useState(false);

  const workspaceItem = {
    label: (
      <div
        className={styles.logout}
        onClick={() => {
          setMode(SwitchMode.Workspace);
          setIsOpenSwitchModal(true);
        }}
      >
        <AppControlAction variant="switchWorkSpace" />
        <span>Chuyển workspace</span>
      </div>
    ),
    key: 'switch_workspace',
  };
  const roleItem = {
    label: (
      <div
        className={styles.logout}
        onClick={() => {
          setMode(SwitchMode.Roles);
          setIsOpenSwitchModal(true);
        }}
      >
        <AppControlAction variant="role" />
        <span>Chuyển chức danh</span>
      </div>
    ),
    key: 'switch_role',
  };

  const handleLogout = useCallback(async () => {
    const fcmToken = loadState('fcmToken');
    const reqParams = { deviceToken: fcmToken, platform: 'web' };
    await Promise.all([
      onDeleteDevice(reqParams),
      dispatch(onLogout(refreshToken)),
    ]);
  }, [refreshToken]);

  const defaultItems = [
    {
      type: 'divider',
    },
    {
      label: (
        <div className={styles.logout} onClick={handleLogout}>
          <AppControlAction variant="logout" />
          <span> Đăng xuất</span>
        </div>
      ),
      key: 'logout',
    },
  ];

  const [items, setItems] = useState<MenuProps['items']>([]);

  useEffect(() => {
    let items: any = [
      {
        label: (
          <Row gutter={[0, 16]} className={styles.user_avatar}>
            <Col xs={24} className={styles.info_avatar}>
              <AvatarRender
                avatar={currentUser?.avatar}
                name={currentUser?.name || currentUser?.email}
                size={40}
              />
              {/* <Image src={currentUser?.avatar ?? EmptyAvatar.src} alt='' width={40} height={40} className='avatar' preview={false} /> */}
              <div>
                <AppTypo variant="h5">{currentUser?.name}</AppTypo>
                <p>{currentUser?.email}</p>
              </div>
            </Col>
            <Col xs={24}>
              <Row
                align={'middle'}
                justify={'space-between'}
                gutter={[4, 0]}
                wrap={false}
              >
                <Col>
                  <AppTypo variant="p-md-reg">
                    Workspace: {currentUser?.currentLoginShop?.name ?? '-'}
                  </AppTypo>
                </Col>
                <Col style={{ display: 'flex' }}>
                  <AppButton type="link" onClick={handleShowWorkspace}>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="20"
                      height="20"
                      viewBox="0 0 20 20"
                      fill="none"
                    >
                      <path
                        d="M9.99984 14.791C10.345 14.791 10.6248 14.5112 10.6248 14.166V9.16602C10.6248 8.82084 10.345 8.54102 9.99984 8.54102C9.65466 8.54102 9.37484 8.82084 9.37484 9.16602V14.166C9.37484 14.5112 9.65466 14.791 9.99984 14.791Z"
                        fill="#121111"
                      />
                      <path
                        d="M9.99984 5.83268C10.4601 5.83268 10.8332 6.20578 10.8332 6.66602C10.8332 7.12625 10.4601 7.49935 9.99984 7.49935C9.5396 7.49935 9.1665 7.12625 9.1665 6.66602C9.1665 6.20578 9.5396 5.83268 9.99984 5.83268Z"
                        fill="#121111"
                      />
                      <path
                        fill-rule="evenodd"
                        clip-rule="evenodd"
                        d="M1.0415 9.99935C1.0415 5.0518 5.05229 1.04102 9.99984 1.04102C14.9474 1.04102 18.9582 5.0518 18.9582 9.99935C18.9582 14.9469 14.9474 18.9577 9.99984 18.9577C5.05229 18.9577 1.0415 14.9469 1.0415 9.99935ZM9.99984 2.29102C5.74264 2.29102 2.2915 5.74215 2.2915 9.99935C2.2915 14.2565 5.74264 17.7077 9.99984 17.7077C14.257 17.7077 17.7082 14.2565 17.7082 9.99935C17.7082 5.74215 14.257 2.29102 9.99984 2.29102Z"
                        fill="#121111"
                      />
                    </svg>
                  </AppButton>
                </Col>
              </Row>
            </Col>
            <Col xs={24}>
              <AppTypo variant="p-md-reg">
                Chức danh:{' '}
                {`${currentUser?.currentLoginWorkSpaces?.position?.name ?? ''} - ${currentUser?.currentLoginWorkSpaces?.department?.name ?? ''}`}
              </AppTypo>
            </Col>
          </Row>
        ),
        key: 'username',
      },
      {
        type: 'divider',
      },
    ];
    if (workspaces && workspaces?.length > 1) {
      items.push(workspaceItem);
    }
    if (roles && roles?.length > 1) {
      items?.push(roleItem);
    }
    items = [...items, ...defaultItems];
    setItems(items);
  }, [currentUser, workspaces, roles]);

  const handleShowWorkspace = () => {
    setModalProps({
      open: true,
      // okText: messages['common.close'] as string,
      onOk: () => {
        handleChangeModalProps({ open: false });
      },
      closable: false,
      onClosable: () => {
        handleChangeModalProps({ open: false });
      },
    });
  };

  const handleChangeModalProps = (values: AppModalProps) => {
    setModalProps((pre) => ({ ...pre, ...values }));
  };

  console.log('currentUser', currentUser);

  return (
    <>
      <SwitchModal
        defaultMode={mode}
        isOpen={isOpenSwitchModal}
        setIsOpen={setIsOpenSwitchModal}
      />
      <EnterpriseMembersDrawer
        drawerOpen={drawerOpen}
        setDrawerOpen={setDrawerOpen}
      />
      <div className={styles.menu_info}>
        <Dropdown
          className={'menu_info_profile'}
          trigger={['click']}
          placement="bottomRight"
          menu={{ items }}
          overlayStyle={{
            minWidth: 360,
            width: 360,
            zIndex: 99999,
          }}
          overlayClassName={styles.avatar_card_popover}
        >
          {currentUser?.avatar ? (
            <Avatar
              style={{ cursor: 'pointer' }}
              src={currentUser?.avatar}
              alt="avatar"
              size={40}
              className={styles.avatar}
            />
          ) : (
            <Flex
              className={styles.avatar_text_flex}
              align="center"
              justify="center"
            >
              {getLastWordInitial(currentUser?.name || currentUser?.email)}
            </Flex>
          )}
        </Dropdown>
      </div>

      <AppModalV3 width={modalProps.width} {...modalProps}>
        <Row gutter={[0, 16]}>
          <Col xs={24}>
            <CardWorkspace
              avatar={currentUser?.currentLoginShop?.avatar}
              name={currentUser?.currentLoginShop?.name}
              date={currentUser?.currentLoginShop?.registerDate}
              phone={currentUser?.currentLoginShop?.phone}
              email={currentUser?.currentLoginShop?.email}
            />
          </Col>
          <Col xs={24} style={{ textAlign: 'center' }}>
            <AppButton
              type="primary"
              onClick={() => handleChangeModalProps({ open: false })}
            >
              {messages['common.close'] as string}
            </AppButton>
          </Col>
        </Row>
      </AppModalV3>
    </>
  );
};

export default memo(UserInfo);
