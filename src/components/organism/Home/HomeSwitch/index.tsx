import { Row, Col, Flex } from 'antd';
import { useDispatch, useSelector } from 'react-redux';
import React, { useState } from 'react';
import { AppState } from '@auth0/auth0-react';

import AppButton from 'components/atoms/AppButton';
import { SwitchMode } from 'components/organism/Home/SwitchModal';
import { loadState } from 'utils/LocalStore';
import { onAddDevice, onDeleteDevice } from 'redux/actions/Notification';
import { onLogout } from 'redux/actions/Auth';
import IntlMessages from '@crema/utility/IntlMessages';
import { usePreRenderActions } from '@crema/utility/PreRenderProvider';

import Roles from './Roles';
import Workspaces from './Workspaces';

type PropsTypes = {
  mode: number;
  setMode: (mode: number) => void;
  workspacesItems: Array<any>;
  setWorkspacesItems: (workspacesItems: any) => void;
  rolesItems: Array<any>;
  setRolesItems: (rolesItems: any) => void;
};
const HomeSwitch = (props: PropsTypes) => {
  const { refreshToken } = useSelector<AppState, AppState['auth']>(
    ({ auth }) => auth,
  );
  const { mode, setMode, workspacesItems, rolesItems, setRolesItems } = props;

  const dispatch = useDispatch();
  const fcmToken = loadState('fcmToken');
  const [loading, setLoading] = useState(false);
  const [selectedWorkspace, setSelectedWorkspace] = useState<any>();
  const [selectedRole, setSelectedRole] = useState<any>();
  const { getsetRoles, getCurrentUser } = usePreRenderActions();
  const isDisabledContinue =
    (mode === SwitchMode.Workspace && !selectedWorkspace) ||
    (mode === SwitchMode.Roles && !selectedRole);

  const handleLogout = async () => {
    const fcmToken = loadState('fcmToken');
    const reqParams = {
      deviceToken: fcmToken,
      platform: 'web',
    };
    await Promise.allSettled([
      onDeleteDevice(reqParams),
      dispatch(onLogout(refreshToken)),
    ]);
  };

  const handleContinueRole = async (item: any) => {
    setLoading(true);
    const reqParams = {
      deviceToken: fcmToken,
      platform: 'web',
    };
    await onAddDevice(reqParams);
    await getCurrentUser(item);
    setLoading(false);
  };

  const handleContinueWorkSpace = async (item: any) => {
    setLoading(true);
    const shopCode = item?.code;
    const roles: any = await getsetRoles(shopCode);
    if (roles?.length == 1) {
      const role = roles[0];
      await getCurrentUser(role);
      setLoading(false);
      return;
    }
    setRolesItems(roles);
    setMode(SwitchMode.Roles);
    setLoading(false);
  };

  const handleBack = async () => {
    if (mode === SwitchMode.Workspace) {
      handleLogout();
    } else {
      setMode(SwitchMode.Workspace);
    }
  };

  const handleContinue = async () => {
    if (mode === SwitchMode.Workspace && selectedWorkspace) {
      handleContinueWorkSpace(selectedWorkspace);
    } else if (selectedRole) {
      handleContinueRole(selectedRole);
    }
  };

  return (
    <Row gutter={[0, 24]} style={{ width: '100%' }}>
      <Col xs={24} className="select_board_content">
        {mode == SwitchMode.Workspace && (
          <Workspaces
            cardItems={workspacesItems}
            selectedWorkspace={selectedWorkspace}
            setSelectedWorkspace={setSelectedWorkspace}
          />
        )}
        {mode == SwitchMode.Roles && (
          <Roles
            cardItems={rolesItems}
            selectedRole={selectedRole}
            setSelectedRole={setSelectedRole}
          />
        )}
      </Col>
      <Col xs={24}>
        <Flex justify="end" gap={12}>
          <AppButton
            type="default"
            onClick={
              mode == SwitchMode.Workspace || workspacesItems?.length === 1
                ? handleLogout
                : handleBack
            }
          >
            {mode == SwitchMode.Workspace || workspacesItems?.length === 1 ? (
              <IntlMessages id="common.logout" />
            ) : (
              <IntlMessages id="common.back" />
            )}
          </AppButton>
          <AppButton
            type="primary"
            loading={loading}
            disabled={isDisabledContinue}
            onClick={handleContinue}
          >
            <IntlMessages id="common.continue" />
          </AppButton>
        </Flex>
      </Col>
    </Row>
  );
};

export default HomeSwitch;
