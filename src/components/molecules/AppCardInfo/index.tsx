import { Tooltip } from 'antd';
import { memo } from 'react';

import './styles.scss';
import AvatarRender from '../AvatarRender';

type AppCardProps = {
  item: any;
  isActive: boolean;
  onClick?: (item) => void;
  imageUrl: string;
  title: string;
  name?: string;
};

const AppCardInfo = (props: AppCardProps) => {
  const { item, title, imageUrl, isActive, onClick, name } = props;
  return (
    <div
      className={isActive ? 'active app_card' : 'app_card'}
      onClick={() => {
        onClick?.(item);
      }}
    >
      <AvatarRender avatar={imageUrl} name={name} size={44} />
      <Tooltip title={title}>
        <p
          className="limit-text limit-text-1"
          style={{ marginBottom: 0, textAlign: 'left' }}
        >
          {title}
        </p>
      </Tooltip>
    </div>
  );
};

export default memo(AppCardInfo);
