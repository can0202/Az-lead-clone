import Link from 'next/link';
import React from 'react';
import { MessageFormatElement } from 'react-intl';
import { RouterConfigData } from '@crema/types/models/Apps';
import { AppState } from '@auth0/auth0-react';
import { useSelector } from 'react-redux';

const renderMenuItemChildren = (
  item: RouterConfigData,
  messages: Record<string, string> | Record<string, MessageFormatElement[]>,
) => {
  const { icon, messageId, path } = item;

  if (path && path.includes('/'))
    return {
      key: item.id,
      icon:
        icon &&
        (React.isValidElement(icon) ? (
          <span className="ant-menu-item-icon">{icon}</span>
        ) : (
          <span className="ant-menu-item-icon" />
        )),
      label: (
        <Link href={path} passHref>
          <span data-testid={messageId.toLowerCase + '-nav'}>
            {messages[messageId] as string}
          </span>
        </Link>
      ),
    };
  else {
    return {
      key: item.id,
      icon:
        icon &&
        (React.isValidElement(icon) ? (
          <span className="ant-menu-item-icon">{icon}</span>
        ) : (
          <span className="ant-menu-item-icon" />
        )),
      label: (
        <span data-testid={messageId.toLowerCase + '-nav'}>
          {messages[messageId] as string}
        </span>
      ),
    };
  }
};

const renderMenuItem: any = (
  item: RouterConfigData,
  messages: Record<string, string> | Record<string, MessageFormatElement[]>,
) => {
  return item.type === 'group'
    ? {
        ...renderMenuItemChildren(item, messages),
        children: item.children?.map((item) => renderMenuItem(item, messages)),
        type: 'group',
      }
    : {
        ...renderMenuItemChildren(item, messages),
      };
};

const renderMenu = (
  item: RouterConfigData,
  messages: Record<string, string> | Record<string, MessageFormatElement[]>,
) => {
  return item.type === 'collapse'
    ? {
        ...renderMenuItemChildren(item, messages),
        children: item.children?.map((item) =>
          renderMenuItemChildren(item, messages),
        ),
        type: 'collapse',
      }
    : {
        exact: item.exact,
        ...renderMenuItemChildren(item, messages),
      };
};

export const getRouteMenus = (
  routesConfig: RouterConfigData[],
  messages: Record<string, string> | Record<string, MessageFormatElement[]>,
) => {
  const { menu } = useSelector<AppState, AppState['auth']>(({ auth }) => auth);
  const routeMenus: Array<any> = menu ?? [];
  const routes: Array<any> = [];
  routeMenus?.map((item) => {
    const childPath: Array<any> = item.childPath ?? [];
    let parents: Array<any> = routesConfig.filter(
      (route) => route.id === item.path,
    );
    if (parents.length === 0) return;
    const routerChild: Array<any> = [];
    let children: Array<any> = parents[0]?.children ?? [];
    children = children?.map((child: any) => {
      if (childPath.includes(child.id)) {
        routerChild.push(child);
      }
    });
    parents[0].children = routerChild;
    routes.push(parents[0]);
  });
  return routes.map((route) => renderMenu(route, messages));
};
