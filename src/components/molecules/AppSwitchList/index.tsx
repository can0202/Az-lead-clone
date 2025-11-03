import { List, ListProps } from 'antd';
import { memo } from 'react';

import AppText from 'components/atoms/AppText';

import AppList from '../AppList';
import styles from './index.module.scss';
import AvatarRender from '../AvatarRender';

type SwitchListType = 'account' | 'workspace' | 'role';
type SwitchListItemProps = {
  type: SwitchListType;
  focusId?: string;
  handleClickItem: (item: any) => void;
  selectItem?: any;
} & ListProps<any>;
export const SwitchItem = ({
  type,
  item,
  focusId,
  handleClickItem,
  selectItem,
}) => {
  const { avatar } = item;

  let title;
  let id;
  switch (type) {
    case 'account':
      const detail = item?.detail;
      const name =
        detail?.type?.code === '1'
          ? (detail?.fullName ?? detail?.phone)
          : (detail?.name ?? detail?.phone);
      title = `Chuyển sang tài khoản ${name} `;
      const type = item?.type?.code;
      id = type === '1' ? `U_${item?.ssoId}` : `E_${item?.ssoId}`;
      break;
    case 'workspace':
      id = item?.code;
      title = `Workspace của ${item?.name || item?.phone || ''} `;
      break;
    case 'role':
      id = `${item?.currentLoginShop?.code}_${item?.department?.code}_${item?.position?.code}`;
      title = `${item?.position ? item?.position?.name : ''}  ${item?.department ? 'phòng ' + item?.department?.name : ''}`;
      break;
  }
  return (
    <List.Item
      className={styles.switch_item}
      onClick={() => handleClickItem(item)}
    >
      <List.Item.Meta
        avatar={<AvatarRender avatar={avatar} name={item?.name} size={44} />}
        description={<AppText>{title}</AppText>}
        className={
          selectItem?.currentLoginShop?.id === item?.currentLoginShop?.id
            ? 'active'
            : avatar
              ? 'avatar'
              : 'avatar_text'
        }
      />
    </List.Item>
  );
};
const AppSwitchList = (props: SwitchListItemProps) => {
  const { type, focusId = '', dataSource, handleClickItem, selectItem } = props;
  return (
    <AppList
      {...props}
      dataSource={dataSource}
      renderItem={(item) => (
        <SwitchItem
          type={type}
          focusId={focusId}
          item={item}
          handleClickItem={handleClickItem}
          selectItem={selectItem}
        />
      )}
    />
  );
};

export default memo(AppSwitchList);
