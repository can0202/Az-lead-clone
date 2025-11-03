'use client';
import { useParams } from 'next/navigation';

import EmployeeViewDetail from 'components/organism/Employee/EmployeeViewDetail';
import AppCard from 'components/atoms/AppCard';

const PageEmployees = () => {
  const params = useParams();
  const code = params?.id;
  const record = { code };

  return (
    <div className="content-wrapper">
      <AppCard
        style={{
          height: 'calc(100vh - 110px)',
          display: `block`,
          overflow: 'hidden',
        }}
        styles={{
          body: {
            height: 'calc(100vh - 110px)',
            padding: 16,
          },
        }}
      >
        <EmployeeViewDetail record={record} />
      </AppCard>
    </div>
  );
};

export default PageEmployees;
