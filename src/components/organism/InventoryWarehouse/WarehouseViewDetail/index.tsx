import { Col, Row } from 'antd';

import RowDividerDisplay from 'components/molecules/RowDividerDisplay';

import styles from './style.module.scss';

type PropsTypes = {
  record: any;
};
const WarehouseViewDetail = (props: PropsTypes) => {
  const { record } = props;
  return (
    <Row gutter={[0, 24]} className={styles.inventory_warehouse_detail}>
      <Col xs={24}>
        <RowDividerDisplay
          labelId="common.inventoryWarehouseName"
          valueId={record?.name}
        />
      </Col>
      <Col xs={24}>
        <RowDividerDisplay labelId="common.form" valueId={record?.form?.name} />
      </Col>
    </Row>
  );
};
export default WarehouseViewDetail;
