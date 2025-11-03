'use client';
import { useParams } from 'next/navigation';

const PageCateProject = () => {
  const params = useParams();

  return `Dự án quan tâm - ${params?.id}`;
};

export default PageCateProject;
