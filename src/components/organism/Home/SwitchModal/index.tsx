import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { AppState } from '@auth0/auth0-react';

import AppModalV3, { AppModalProps } from 'components/molecules/AppModalV3';
import { usePreRenderActions } from '@crema/utility/PreRenderProvider';
import IntlMessages from '@crema/utility/IntlMessages';
import AppLoader from '@crema/components/AppLoader';
import {
  onGetWorkspaces,
  onSetDraftShopCode,
  onSetShopCode,
} from 'redux/actions/Auth';

import SwitchRoles from './SwitchRoles';
import SwitchWorkSpace from './SwitchWorkSpace';
import styles from '../style.module.scss';

export const SWITCH_MODE = {
  WORKSPACE: 1,
  ROLE: 2,
};
export type ISWITCH_MODE = (typeof SWITCH_MODE)[keyof typeof SWITCH_MODE];

export enum SwitchMode {
  Workspace = 1,
  Roles = 2,
}
type PropsTypes = {
  defaultMode: SwitchMode;
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
};
const SwitchModal = (props: PropsTypes) => {
  const dispatch = useDispatch();
  const { currentUser, workspaces, draftShopCode } = useSelector<
    AppState,
    AppState['auth']
  >(({ auth }) => auth);
  const { defaultMode, isOpen, setIsOpen } = props;
  const [mode, setMode] = useState<SwitchMode>();
  const [modalInfo, setModalInfo] = useState<AppModalProps>({});

  const { getRoles, getCurrentUser } = usePreRenderActions();
  const [loading, setLoading] = useState<boolean>(false);
  const [workspacesItems, setWorkspacesItems] = useState<any>([]);
  const [rolesItems, setRolesItems] = useState<any>([]);
  const [workspaceSelected, setWorkspaceSelected] = useState<any>('');
  const [roleSelected, setRoleSelected] = useState<any>('');

  const handleInWorkSpace = async () => {
    setLoading(true);
    const workspaces: any = await dispatch(onGetWorkspaces());
    setLoading(false);
    setWorkspacesItems(workspaces);
    handleChangeModalProps({
      title: <IntlMessages id="common.switchWorkspace" />,
      okText: <IntlMessages id="common.next" />,
      cancelText: <IntlMessages id="common.cancel" />,
    });
    setLoading(false);
  };

  const handleInRoles = async () => {
    setLoading(true);
    const res: any = await getRoles(draftShopCode);
    const currentShop = currentUser?.currentLoginShop;
    const currentWorkspace = currentUser?.currentLoginWorkSpaces;
    const focusId = `${currentShop.code}_${currentWorkspace.department?.code}_${currentWorkspace.position?.code}`;

    let roles: Array<any> = res || [];
    roles = roles?.map((roleItem: any) => {
      const departmentCode = roleItem?.department?.code;
      const currentLoginShopCode = currentUser?.currentLoginShop?.code;
      const positionCode = roleItem?.position?.code;
      const value = `${currentLoginShopCode}_${departmentCode}_${positionCode}`;
      return {
        ...roleItem,
        value: value,
      };
    });
    const role = roles?.find((roleItem: any) => roleItem.value === focusId);
    setRoleSelected(role);
    handleChangeModalProps({
      title: <IntlMessages id="common.switchPosition" />,
      okText: <IntlMessages id="common.next" />,
      cancelText:
        workspacesItems?.length > 0 ? (
          <IntlMessages id="common.back" />
        ) : (
          <IntlMessages id="common.cancel" />
        ),
    });

    if (roles.length == 1) {
      const role = roles[0];
      setLoading(false);
      await dispatch(onSetShopCode(draftShopCode));
      await getCurrentUser(role);
      setLoading(false);
      return;
    }
    setRolesItems(roles);
    setLoading(false);
  };

  const handleClickWorkSpace = async (item: any) => {
    dispatch(onSetDraftShopCode(item));
    setWorkspaceSelected((prev) => item);
  };

  const handleClickRole = async (item: any) => {
    setRoleSelected((prev) => item);
  };

  const handleChangeModalProps = (props: AppModalProps) => {
    setModalInfo((pre) => ({ ...pre, ...props }));
  };

  useEffect(() => {
    switch (mode) {
      case SwitchMode.Workspace: {
        handleInWorkSpace();
        break;
      }
      case SwitchMode.Roles: {
        handleInRoles();
        break;
      }
      default: {
      }
    }
  }, [mode]);

  useEffect(() => {
    if (isOpen) {
      const code = currentUser?.currentLoginShop?.code;
      dispatch(onSetDraftShopCode(code));
      setWorkspaceSelected(code);
      switch (defaultMode) {
        case SwitchMode.Workspace: {
          setModalInfo({
            title: <IntlMessages id="common.switchWorkspace" />,
            okText: <IntlMessages id="common.next" />,
            cancelText: <IntlMessages id="common.cancel" />,
          });
          setWorkspacesItems(workspaces);
          break;
        }
        case SwitchMode.Roles: {
          setModalInfo({
            title: <IntlMessages id="common.switchPosition" />,
            okText: <IntlMessages id="common.next" />,
            cancelText: <IntlMessages id="common.cancel" />,
          });
          setWorkspacesItems([]);
          break;
        }
      }
      setMode(defaultMode);
    } else {
      setMode(undefined);
    }
  }, [isOpen, defaultMode]);

  const handleSubmit = async () => {
    switch (mode) {
      case SwitchMode.Workspace: {
        setLoading(true);
        const shopCode = workspaceSelected;
        dispatch(onSetDraftShopCode(shopCode));
        setMode(SwitchMode.Roles);
        break;
      }
      case SwitchMode.Roles: {
        if (draftShopCode) {
          await dispatch(onSetShopCode(draftShopCode));
        }
        await getCurrentUser(roleSelected);
        setLoading(false);
        break;
      }
    }
  };

  const handleCancel = async () => {
    switch (mode) {
      case SwitchMode.Workspace: {
        setIsOpen(false);
        break;
      }
      case SwitchMode.Roles: {
        if (workspacesItems?.length > 1) {
          setMode(SwitchMode.Workspace);
        } else {
          setIsOpen(false);
        }
        break;
      }
    }
  };
  return (
    <AppModalV3
      className={styles.switch_account_modal}
      open={isOpen}
      width={480}
      {...modalInfo}
      onOk={handleSubmit}
      onClosable={() => {
        setIsOpen(false);
      }}
      onCancel={handleCancel}
    >
      {loading ? (
        <AppLoader />
      ) : (
        <>
          {mode == SwitchMode.Workspace && (
            <SwitchWorkSpace
              currentUser={currentUser}
              cardItems={workspacesItems}
              handleClickItem={handleClickWorkSpace}
            />
          )}
          {mode == SwitchMode.Roles && (
            <SwitchRoles
              currentUser={currentUser}
              cardItems={rolesItems}
              handleClickItem={handleClickRole}
            />
          )}
        </>
      )}
    </AppModalV3>
  );
};

export default SwitchModal;
