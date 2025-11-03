'use client';
import { useParams } from 'next/navigation';

import TaskDetail from 'modules/takManagement/TaskDetail';

const PageTaskCode = () => {
  const params = useParams();
  const query = new URLSearchParams(window.location.search);
  const decodeP = query.get('p');
  const p = encodeURIComponent(decodeP);
  const taskCode: string = params?.id.toString();
  return <TaskDetail taskCode={taskCode} p={p} />;
};

export default PageTaskCode;
