import clsx from 'clsx';

import styles from './style.module.scss';

type AppIconMenuProps = {
  isActive?: boolean;
  title?: string;
  icon: React.ReactNode;
  handleClick?: () => void;
};

const AppIconMenu = (props: AppIconMenuProps) => {
  const { isActive, title, icon, handleClick } = props;
  return (
    <span
      onClick={handleClick}
      className={clsx({
        [styles.default]: true,
        [styles.active]: isActive,
      })}
      title={title}
    >
      {icon}
    </span>
  );
};
export default AppIconMenu;
