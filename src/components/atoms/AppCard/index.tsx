import { Card } from 'antd';
import { CardProps } from 'antd/lib';
import clsx from 'clsx';

import styles from './style.module.scss';

const AppCard = (props: CardProps) => {
  return <Card {...props} className={clsx(styles.card, props.className)} />;
};

export default AppCard;
