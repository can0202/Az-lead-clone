import { useIntl } from 'react-intl';
import { Col, Row } from 'antd';

import AppModal from 'components/molecules/AppModal';
import AppTable from 'components/atoms/AppTable';
import AppModalV3 from 'components/molecules/AppModalV3';
import AppNotFound from 'components/molecules/AppNotFound';
import useResize from 'hook/useResize';
import useViewportHeight from 'hook/useViewportHeight';

import ChooseInventoryFilter from '../ChooseInventoryFilter';
import useChooseInventoryModal from './useChooseInventoryModal';
import styles from './style.module.scss';

export enum ChooseInventoryType {
  CHOOSE_INVENTORY = 'CHOOSE_INVENTORY',
  ADD_INVETORY_INTEREST = 'ADD_INVETORY_INTEREST',
}
type PropsTypes = {
  info: {
    action: () => void;
    record: any;
    type: ChooseInventoryType | undefined;
  };
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
  handleClose?: () => void;
  zIndex?: number;
};

const ChooseInventoryModal = (props: PropsTypes) => {
  const { info, isOpen, setIsOpen } = props;
  const { messages } = useIntl();
  const isMobile = useResize(767);
  const viewPort = useViewportHeight();
  const {
    modalProps,
    current,
    setCurrent,
    total,
    loading,
    columns,
    dataSource,
    selectedRowKeys,
    handleSelectChange,
    handleChangeSearchParams,

    handleSubmit,
    handleClose,
    searchWithDefaultValues,
  } = useChooseInventoryModal(info, setIsOpen);
  return (
    <div>
      <AppModalV3
        title={
          info?.type === ChooseInventoryType.CHOOSE_INVENTORY
            ? (messages['common.chooseInventory'] as string)
            : (messages['common.addInventoryInterested'] as string)
        }
        open={isOpen}
        okText={messages['common.save'] as string}
        cancelText={messages['common.cancel'] as string}
        onOk={handleSubmit}
        onCancel={handleClose}
        onClosable={handleClose}
        width={1200}
        styles={{
          body: {
            height: isMobile ? 'calc(-250px + 100vh)' : 'calc(100vh - 300px)',
          },
        }}
        {...modalProps}
      >
        <ChooseInventoryFilter
          handleChangeSearchParams={handleChangeSearchParams}
        />
        <AppTable
          style={{
            marginTop: 16,
            height: isMobile ? 'calc(100% - 120px)' : 'calc(100% - 60px)',
          }}
          current={current}
          setCurrent={setCurrent}
          total={total}
          loading={loading}
          columns={columns}
          dataSource={dataSource}
          selectedRowKeys={selectedRowKeys}
          handleSelectChange={handleSelectChange}
          scroll={{
            x: 500,
            y: !isMobile
              ? `${viewPort - 496}px`
              : Number(total) <= 20
                ? `${viewPort - 326}px`
                : `${viewPort - 380}px`,
          }}
          isFullScreen={false}
          handleChangePage={handleChangeSearchParams}
          selectionType="checkbox"
          className={styles.table_choose_inventory}
          searchWithDefaultValues={searchWithDefaultValues}
        />
      </AppModalV3>
    </div>
  );
};

export default ChooseInventoryModal;
