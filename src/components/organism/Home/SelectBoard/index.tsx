'use client';
import React, { memo, useEffect, useState } from 'react';
import { Col, Row } from 'antd';
import { useSelector } from 'react-redux';

import { usePreRenderActions } from '@crema/utility/PreRenderProvider';
import IntlMessages from '@crema/utility/IntlMessages';
import { AppState } from 'redux/store';

import { SwitchMode } from '../SwitchModal';
import './styles.scss';
import HomeSwitch from '../HomeSwitch';

const SelectBoard = () => {
  const [mode, setMode] = useState<any>(SwitchMode.Workspace);
  const [workspacesItems, setWorkspacesItems] = useState<any>([]);
  const [rolesItems, setRolesItems] = useState<any>([]);
  const isWorkspaceMode = mode === SwitchMode.Workspace;
  const { getsetRoles, getCurrentUser } = usePreRenderActions();

  const { workspaces, selectWorkspace } = useSelector<
    AppState,
    AppState['auth']
  >(({ auth }) => auth);

  const handleInWorkSpace = async () => {
    if (workspaces.length === 0) {
      setWorkspacesItems([]);
      setRolesItems([]);
      return;
    }
    // Tự động đăng nhập nếu chỉ có 1 workspace
    if (workspaces.length === 1) {
      const singleWorkspace = workspaces[0];
      await handleSingleWorkspace(singleWorkspace);
      return;
    }

    // Nếu có nhiều workspace, yêu cầu người dùng chọn
    setWorkspacesItems(workspaces);
  };

  useEffect(() => {
    handleInWorkSpace();
  }, [mode]);

  const handleSingleWorkspace = async (workspace) => {
    const shopCode = workspace.code;
    const res = await getsetRoles(shopCode);
    const roles = Array.isArray(res) ? res : [];

    if (roles?.length === 1) {
      await getCurrentUser(roles[0]);
    } else {
      setWorkspacesItems([workspace]);
      setRolesItems(roles);
      setMode(SwitchMode.Roles);
    }
  };

  return (
    <div
      className={`select-board ${(!isWorkspaceMode && rolesItems?.length > 5) || (isWorkspaceMode && workspacesItems?.length > 5) ? 'is-scroll' : ''}`}
      style={{ maxWidth: '440px', width: '100%' }}
    >
      <Row gutter={[0, 24]} style={{ textAlign: 'center' }}>
        <Col xs={24} className="select-board-title">
          <h1>
            {isWorkspaceMode ? (
              <IntlMessages id="common.chooseWorkspace" />
            ) : (
              <IntlMessages id="common.choosePosition" />
            )}
          </h1>
          {isWorkspaceMode ? (
            <p>
              <IntlMessages id="common.chooseWorkspaceSub" />
            </p>
          ) : workspacesItems?.length === 1 ? (
            <p>
              Bạn đang ở workspace <strong>{workspacesItems[0]?.name}</strong>,
              vui lòng chọn chức danh bạn muốn thao tác.
            </p>
          ) : (
            <p>
              Bạn đang ở workspace <strong>{selectWorkspace?.name}</strong>, vui
              lòng chọn chức danh bạn muốn thao tác.
            </p>
          )}
        </Col>

        <Col xs={24}>
          <HomeSwitch
            mode={mode}
            setMode={setMode}
            workspacesItems={workspacesItems}
            setWorkspacesItems={setWorkspacesItems}
            rolesItems={rolesItems}
            setRolesItems={setRolesItems}
          />
        </Col>
      </Row>
    </div>
  );
};

export default memo(SelectBoard);
