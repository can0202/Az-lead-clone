import { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';

import { onGetCartInventoryType } from 'redux/actions/Cart';
import { pageSize } from 'shared/constants/AppConst';
const useWarehousePanelChildren = (item, activePanel, searchParams: any) => {
  const dispatch = useDispatch();

  const [loading, setLoading] = useState(false);
  const [cartTypes, setCartTypes] = useState<any[]>([]);
  const [activeWarehousePanel, setActiveWarehousePanel] = useState<any>('');

  const fetchCartInventoryType = async (warehouseCode: any) => {
    setLoading(true);
    const payload = {
      ...searchParams,
      page: 1,
      pageSize: pageSize.DEFAULT,
      inventoryWarehouseCode: warehouseCode,
      isAlphabet: true,
    };
    const res: any = await dispatch(onGetCartInventoryType(payload));
    setCartTypes(res || []);
    setActiveWarehousePanel(res?.[0]?.code ?? '');
    setLoading(false);
  };
  useEffect(() => {
    const warehouseCode = item?.code;
    if (warehouseCode == activePanel) {
      fetchCartInventoryType(warehouseCode);
    }
  }, [activePanel, searchParams]);
  return { loading, cartTypes, activeWarehousePanel, setActiveWarehousePanel };
};

export default useWarehousePanelChildren;
