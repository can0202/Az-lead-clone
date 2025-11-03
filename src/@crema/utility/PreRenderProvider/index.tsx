import { useSearchParams } from 'next/navigation';
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  onGetProfilesMeFromCMS,
  onGetWorkspaces,
  onGetSetXCrmTokenByDepartmentCode,
  onGetShopRoles,
  onSetShopCode,
  onSetRolesStore,
  onGetCurrentUser,
  onSetWorkspaces,
  onLogout,
} from 'redux/actions/Auth';
import { onGetAllAppParams } from 'redux/actions/Categories';
import { AppState } from '@auth0/auth0-react';
import { onGetRolesPermission } from 'redux/actions/Roles';
import {
  useThemeActionsContext,
  useThemeContext,
} from '@crema/context/AppContextProvider/ThemeContextProvider';
import { onGetConfigSettings } from 'redux/actions/ConfigSettings';
import { onAddDevice, onDeleteDevice } from 'redux/actions/Notification';
import { loadState } from 'utils/LocalStore';
import { decrypt } from 'utils/Package';
import { initialUrl } from 'shared/constants/AppConst';

interface PreRenderContextProps {
  currentUser?: any;
  isPreLoading: boolean;
  isSwitchMode?: boolean;
}
const PreRenderContext = createContext<PreRenderContextProps>({
  currentUser: null,
  isPreLoading: true,
  isSwitchMode: false,
});

export const usePreRender = () => useContext(PreRenderContext);

interface PreRenderActionsProps {
  // Using
  getWorkspaces: () => void;
  getsetWorkspaces: () => void;
  getRoles: (shopCode: string) => void;
  getsetRoles: (shopCode: string) => void;
  getCurrentUser: (user: any) => void;
  getCurrentUserFromNotification: (data: {
    shopCode?: string;
    departmentCode: string;
    url: string;
  }) => void;
  getCurrentUserWithToken: () => void;
  logout: () => void;
}

const PreRenderActionsContext = createContext<PreRenderActionsProps>({
  // Using
  getWorkspaces: () => {},
  getsetWorkspaces: () => {},
  getRoles: () => {},
  getsetRoles: () => {},
  getCurrentUser: () => {},
  getCurrentUserFromNotification: () => {},
  getCurrentUserWithToken: () => {},
  logout: () => {},
});

export const usePreRenderActions = () => useContext(PreRenderActionsContext);

type PrevRenderProps = {
  children: React.ReactNode;
};
const PreRenderProvider = (props: PrevRenderProps) => {
  const { children } = props;
  const searchParams = useSearchParams();
  const { currentUser, xcrmtoken, refreshToken, accessToken } = useSelector<
    AppState,
    AppState['auth']
  >(({ auth }) => auth);
  const fcmToken = loadState('fcmToken');
  const dispatch = useDispatch();
  const preRenderInitial = {
    currentUser: null,
    isPreLoading: true,
    isSwitchMode: false,
  };
  const { theme } = useThemeContext();
  const { updateTheme } = useThemeActionsContext();
  const [preRenderData, setPreRenderData] =
    useState<PreRenderContextProps>(preRenderInitial);

  const p = searchParams.get('p');

  const handleSetConfigSettings = async () => {
    const res: any = await onGetConfigSettings();
    const current = res?.current;
    const newTheme = {
      code: current?.code,
      ...theme,
    };
    // newTheme.palette.primary.main = current?.primary.main;
    // newTheme.palette.secondary.main = current?.secondary.main;
    newTheme.palette.background = current?.background
      ? current?.background
      : theme.palette.background;
    newTheme.palette.backgroundImage = current?.backgroundImage;
    updateTheme({ ...newTheme });
  };

  const handleGetAccounts = async () => {
    return await dispatch(onGetProfilesMeFromCMS());
  };

  const handleGetWorkspaces = async () => {
    return await dispatch(onGetWorkspaces());
  };

  const handleGetAndSetWorkspaces = async () => {
    const workspaces: any = (await handleGetWorkspaces()) ?? [];
    dispatch(onSetWorkspaces(workspaces));
    return workspaces;
  };

  const handleGetRoles = async (draftShopCode?: string) => {
    const res: any = await dispatch(onGetShopRoles(draftShopCode));
    const {
      avatar = null,
      name = res?.phone,
      workSpaces = [],
      currentLoginShop,
    } = res || {};
    const roles = workSpaces.map((roleItem: any) => ({
      ...roleItem,
      currentLoginShop,
      avatar,
      name,
    }));

    return roles;
  };

  const handleGetAndSetRoles = async (shopCode: string) => {
    await dispatch(onSetShopCode(shopCode));
    const roles: Array<any> = await handleGetRoles(shopCode);
    dispatch(onSetRolesStore(roles));
    return roles || [];
  };

  const fetchCurrentUser = async () => {
    const reqParams = { deviceToken: fcmToken, platform: 'web' };
    const user: any = await dispatch(onGetCurrentUser());
    if (user) {
      await Promise.allSettled([
        fetchAllAppParams(),
        handleSetConfigSettings(),
        dispatch(onGetRolesPermission()),
        onAddDevice(reqParams),
      ]);
    }
    setPreRenderData((pre) => ({
      ...pre,
      currentUser: user,
      isPreLoading: false,
    }));
  };

  const handleGetCurrentUserFromDepartment = async (user: any) => {
    setPreRenderData((pre) => ({
      ...pre,
      isPreLoading: true,
    }));
    const departmentCode = user?.department ? user?.department.code : '';
    const res: any = await dispatch(
      onGetSetXCrmTokenByDepartmentCode(departmentCode),
    );
    if (res) {
      fetchCurrentUser();
      return;
    }
    setPreRenderData((pre) => ({
      ...pre,
      currentUser: null,
      isPreLoading: false,
    }));
  };

  const handleGetCurrentUserFromNotification = async (data: {
    shopCode?: string;
    departmentCode: string;
    url: string;
  }) => {
    setPreRenderData((pre) => ({
      ...pre,
      isSwitchMode: true,
    }));
    const currentShopCode = currentUser?.currentLoginShop?.code;
    const { shopCode, departmentCode, url } = data;
    if (shopCode !== currentShopCode) {
      await dispatch(onSetShopCode(shopCode));
      handleGetAndSetWorkspaces();
      const res: any = await dispatch(onGetShopRoles());
      const avatar = res?.avatar ?? null;
      const name = res?.name ?? res?.phone;
      let roles: Array<any> = res?.workSpaces ?? [];
      roles = roles?.map((roleItem: any) => {
        return {
          ...roleItem,
          avatar: avatar ?? null,
          name: name ?? '',
        };
      });
      dispatch(onSetRolesStore(roles));
      const user: any = await dispatch(
        onGetSetXCrmTokenByDepartmentCode(departmentCode),
      );
      if (user) {
        await handleSetConfigSettings();
        await dispatch(onGetRolesPermission());
      }
    } else {
      const user: any = await dispatch(
        onGetSetXCrmTokenByDepartmentCode(departmentCode),
      );
      if (user) {
        await handleSetConfigSettings();
        await dispatch(onGetRolesPermission());
      }
    }
    setTimeout(() => {
      window.location.replace(url);
    }, 1500);
  };

  const getDecoryptedString = async (encodedString: string) => {
    const decodedString = decodeURIComponent(encodedString);
    const decryptedString = await decrypt(decodedString);
    return decryptedString;
  };

  const fetchCurrentUserWithToken = async () => {
    setPreRenderData((pre) => ({
      ...pre,
      isPreLoading: true,
    }));

    if (xcrmtoken) {
      fetchCurrentUser();
      return;
    }

    if (accessToken) {
      const response: any = await handleGetAccounts();

      if (!response) {
        setPreRenderData((pre) => ({
          ...pre,
          currentUser: null,
          isPreLoading: false,
        }));
        return;
      }
    }

    const workspaces: Array<any> = (await handleGetAndSetWorkspaces()) ?? [];

    // Xử lý cho trường hợp có p từ link dán
    if (p) {
      const decodedString = await getDecoryptedString(p);
      const recordInfo = decodedString ? JSON.parse(decodedString) : null;
      const recordShopIdShopCode = recordInfo?.shopCode;
      const recordDepartmentCode = recordInfo?.departmentCode;
      const validWps = workspaces?.find(
        (item: any) => item?.code === recordShopIdShopCode,
      );
      if (validWps) {
        const shopCode = validWps?.code;
        await dispatch(onSetShopCode(shopCode));
        const roles: Array<any> = (await handleGetAndSetRoles(shopCode)) ?? [];
        const validRoles = roles?.find(
          (item: any) => item?.department?.code === recordDepartmentCode,
        );
        if (validRoles) {
          await handleGetCurrentUserFromDepartment(validRoles);
          return;
        }
      }
    }

    // Xử lý trường hợp khi chỉ có 1 workspaces
    if (workspaces?.length === 1) {
      const workspace = workspaces[0];
      const shopCode = workspace?.code;
      await dispatch(onSetShopCode(shopCode));
      const roles = (await handleGetAndSetRoles(shopCode)) ?? [];
      if (roles.length === 1) {
        const role = roles[0];
        await handleGetCurrentUserFromDepartment(role);
        return;
      }
    }

    // Xử lý auto login
    const workspaceAutoLogin = workspaces?.find((item) => item?.isAutoLogin);
    if (workspaceAutoLogin) {
      const shopCode = workspaceAutoLogin?.code;
      await dispatch(onSetShopCode(shopCode));
      const roles = (await handleGetAndSetRoles(shopCode)) ?? [];
      const roleAutoLogin = roles.find((role) => role.isAutoLogin);
      await handleGetCurrentUserFromDepartment(roleAutoLogin);
      return;
    }

    setPreRenderData((pre) => ({
      ...pre,
      isPreLoading: false,
    }));
  };

  const fetchAllAppParams = async () => {
    await dispatch(onGetAllAppParams());
  };

  useEffect(() => {
    fetchAllAppParams();
  }, []);

  useEffect(() => {
    fetchCurrentUserWithToken();
  }, []);

  const handleLogout = useCallback(async () => {
    const fcmToken = loadState('fcmToken');
    const reqParams = { deviceToken: fcmToken, platform: 'web' };
    await Promise.allSettled([
      onDeleteDevice(reqParams),
      dispatch(onLogout(refreshToken)),
    ]);
  }, [dispatch]);

  return (
    <PreRenderContext.Provider value={preRenderData}>
      <PreRenderActionsContext.Provider
        value={{
          getWorkspaces: handleGetWorkspaces,
          getsetWorkspaces: handleGetAndSetWorkspaces,
          getRoles: handleGetRoles,
          getsetRoles: handleGetAndSetRoles,
          getCurrentUser: handleGetCurrentUserFromDepartment,
          getCurrentUserFromNotification: handleGetCurrentUserFromNotification,
          getCurrentUserWithToken: fetchCurrentUserWithToken,
          logout: handleLogout,
        }}
      >
        {children}
      </PreRenderActionsContext.Provider>
    </PreRenderContext.Provider>
  );
};

export default PreRenderProvider;
