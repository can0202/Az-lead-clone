'use client';
import dynamic from 'next/dynamic';

const KanbanDynamic = dynamic(() => import('./KanbanDynamic'), { ssr: false });

import styles from './style.module.scss';
type PropsType = {
  project: any;
  searchParams: any;
};
const Kanban = (props: PropsType) => {
  const { project, searchParams } = props;

  return (
    <div className={styles.kanban_wrapper}>
      <KanbanDynamic project={project} searchParams={searchParams} />
    </div>
  );
};

export default Kanban;
