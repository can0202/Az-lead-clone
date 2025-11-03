import { type CollapseProps } from 'antd';
import { useEffect, useState } from 'react';

import { NumberFormat } from 'utils/NumberHelper';
import AppText from 'components/atoms/AppText';

import WarehousePanelLabel from './WarehousePanelLabel';
import WarehousePanelChildren from './WarehousePanelChildren';

const useCartContent = (dataSource: any[], searchParams: any) => {
  const warehouse = dataSource?.[0];
  const defaultActivePanel = warehouse?.code || '';
  const [isOpenCartModal, setIsOpenCartModal] = useState(false);
  const [isOpenAddCustomerModal, setIsOpenAddCustomerCartModal] =
    useState(false);
  const [isOpenAddTaskCartModal, setIsOpenAddTaskCartModal] = useState(false);

  const [activePanel, setActivePanel] = useState<any>(defaultActivePanel);

  const items: CollapseProps['items'] = dataSource?.map((warehouse) => {
    return {
      key: warehouse?.code,
      label: <WarehousePanelLabel item={warehouse} />,
      children: (
        <WarehousePanelChildren
          activePanel={activePanel}
          item={warehouse}
          searchParams={searchParams}
        />
      ),
      extra: (
        <AppText
          style={{ fontSize: '12px' }}
        >{`Tổng sản phẩm: ${NumberFormat(warehouse?.totalElement) ?? 0}`}</AppText>
      ),
    };
  });

  useEffect(() => {
    setActivePanel(defaultActivePanel);
  }, [defaultActivePanel]);

  return {
    items,

    isOpenCartModal,
    setIsOpenCartModal,

    isOpenAddCustomerModal,
    setIsOpenAddCustomerCartModal,

    isOpenAddTaskCartModal,
    setIsOpenAddTaskCartModal,

    activePanel,
    setActivePanel,
    defaultActivePanel,
  };
};
export default useCartContent;
