import React, { useEffect, useState } from 'react';
import { Grid } from 'antd';
import AppSidebar from './AppSidebar';
import AppHeader from './AppHeader';
import AppContentView from '../../AppContentView';
import AppThemeSetting from '../../AppThemeSetting';
import AppFooter from '../components/AppFooter';
import clsx from 'clsx';
import { FooterType } from '@crema/constants/AppEnums';
import { isEmpty } from '../../../../helpers/Common';
import { useLayoutContext } from '@crema/context/AppContextProvider/LayoutContextProvider';
import {
  StyledAppLayout,
  StyledAppLayoutMain,
  StyledMainScrollbar,
} from './index.styled';
import { RouterConfigData } from '@crema/types/models/Apps';
import IntlMessages from '@crema/utility/IntlMessages';
import { usePathname } from 'next/navigation';
import { nullLayoutRoute } from 'shared/constants/AppConst';
import { matchPath } from 'react-router-dom';
import useResize from 'hook/useResize';
import useViewportHeight from 'hook/useViewportHeight';

const { useBreakpoint } = Grid;

const titleLabels = {
  dashboard: <IntlMessages id="navbar.dashboard" />,
  'inventory-warehouse': <IntlMessages id="common.inventoryWarehouseList" />,
  products: <IntlMessages id="subNavbar.productList" />,
  carts: <IntlMessages id="subNavbar.cart" />,
  'sales-program': <IntlMessages id="common.salesProgram" />,
  'transaction-management': <IntlMessages id="common.transactionManagement" />,
  employees: <IntlMessages id="subNavbar.employeeList" />,
  'employees-management': <IntlMessages id="navbar.employeesManagement" />,
  customers: <IntlMessages id="subNavbar.customerList" />,
  tasks: <IntlMessages id="subNavbar.taskList" />,
  forms: <IntlMessages id="subNavbar.forms" />,
  projects: <IntlMessages id="subNavbar.projects" />,
  departments: <IntlMessages id="subNavbar.departments" />,
  properties: <IntlMessages id="subNavbar.properties" />,
  authen: <IntlMessages id="subNavbar.authen" />,
  'pick-lists': <IntlMessages id="subNavbar.pickLists" />,
  'work-flows': <IntlMessages id="subNavbar.workflows" />,
  tags: <IntlMessages id="subNavbar.tags" />,
  'job-types': <IntlMessages id="subNavbar.jobTypes" />,
  general: <IntlMessages id="common.generalConfig" />,
  positions: <IntlMessages id="subNavbar.position" />,
};

type Props = {
  children: React.ReactNode;
  routesConfig?: RouterConfigData[];
};
const DefaultLayout: React.FC<Props> = ({ children, routesConfig }) => {
  const isMobile = useResize(767);
  const viewport = useViewportHeight();
  const width = useBreakpoint();
  const [isCollapsed, setCollapsed] = useState(false);
  const { footer, footerType } = useLayoutContext();
  const pathname = usePathname();

  const isUseLayout = !nullLayoutRoute.some(
    (item) => RegExp(item).test(pathname) || matchPath(item, pathname),
  );

  useEffect(() => {
    const key = pathname?.split('/')[2];
    handleSetTitle(key);
  }, [pathname]);

  const onToggleSidebar = () => {
    setCollapsed(!isCollapsed);
  };

  useEffect(() => {
    if (!isEmpty(width)) {
      if (width.xl) {
        setCollapsed(false);
      } else {
        setCollapsed(true);
      }
    }
  }, [width]);

  const [titleText, setTitleText] = useState<any>('');

  const handleSetTitle = (key) => {
    if (!key) {
      setTitleText(<IntlMessages id="navbar.dashboard" />);
      return;
    }
    setTitleText(titleLabels[key]);
    if (isMobile) {
      setCollapsed(true); // ẩn sidebar khi click vào menu item
    }
  };

  return (
    <StyledAppLayout
      className={clsx({
        appMainFooter: footer && footerType === FooterType.FLUID,
        appMainFixedFooter: footer && footerType === FooterType.FIXED,
      })}
      style={{
        overflow: isCollapsed ? 'hidden' : 'auto',
      }}
    >
      <AppSidebar isCollapsed={isCollapsed} routesConfig={routesConfig} />
      <StyledAppLayoutMain
        className={`app-layout-main ${pathname === '/dashboard' ? 'dashboard-page' : ''} `}
      >
        <AppHeader
          isCollapsed={isCollapsed}
          onToggleSidebar={onToggleSidebar}
          titleText={titleText}
        />
        <StyledMainScrollbar style={{ maxHeight: `${viewport - 64}px` }}>
          <AppContentView>{children}</AppContentView>
          <AppFooter />
        </StyledMainScrollbar>
      </StyledAppLayoutMain>
      <AppThemeSetting />
    </StyledAppLayout>
  );
};

export default React.memo(DefaultLayout);
