'use client';
import { useParams } from 'next/navigation';

import CustomerDetail from 'modules/customerManagement/CustomerDetail';

const CustomerDetailPage = () => {
  const params = useParams();
  const query = new URLSearchParams(window.location.search);
  const customerCode: any = params?.id;
  const decodeP = query.get('p');
  const p = encodeURIComponent(decodeP);
  return <CustomerDetail code={customerCode} p={p} />;
};

export default CustomerDetailPage;
