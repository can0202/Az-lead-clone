'use client';
import { useParams } from 'next/navigation';

import InventoryWarehouseDetail from 'modules/productManagement/InventoryWarehouseDetail';

const PageInventoryWarehouse = () => {
  const params = useParams();
  const query = new URLSearchParams(window.location.search);
  const decodeP = query.get('p');
  const p = encodeURIComponent(decodeP);
  const inventoryCode: string = params?.id.toString();
  return <InventoryWarehouseDetail inventoryCode={inventoryCode} p={p} />;
};

export default PageInventoryWarehouse;
