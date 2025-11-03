import { DownOutlined } from '@ant-design/icons';
import { Col, Collapse, Row } from 'antd';

import AppCollapse from 'components/atoms/AppCollapse';
import AppText from 'components/atoms/AppText';
import AppTag from 'components/atoms/AppTag';
import AppLoaderInline from '@crema/components/AppLoaderInline';
import { NumberFormat } from 'utils/NumberHelper';

import styles from './index.module.scss';
import useWarehousePanelChildren from './useWarehousePanelChildren';
import InventoriesChildren from '../InventoriesChildren';

type PropsTypes = {
  activePanel: string;
  item: any;
  searchParams: any;
};
const WarehousePanelChildren = (props: PropsTypes) => {
  const { item, activePanel, searchParams } = props;

  const { Panel } = Collapse;
  const { loading, cartTypes, activeWarehousePanel, setActiveWarehousePanel } =
    useWarehousePanelChildren(item, activePanel, searchParams);
  return (
    <>
      <div className={styles.cart_content_children}>
        {loading && <AppLoaderInline />}
        <AppCollapse
          accordion
          collapsible="header"
          expandIconPosition="start"
          className={'warehouse_collapse'}
          bordered={false}
          activeKey={activeWarehousePanel}
          expandIcon={({ isActive }) => (
            <DownOutlined rotate={isActive ? 180 : 0} />
          )}
          onChange={(e) => {
            setActiveWarehousePanel(e[0]);
          }}
        >
          {cartTypes?.map((cart) => (
            <Panel
              key={cart.code}
              header={
                <Row
                  gutter={[12, 12]}
                  align={'middle'}
                  justify={'space-between'}
                >
                  <Col>
                    <Row gutter={[16, 0]} align={'middle'}>
                      <Col>
                        <AppText ellipsis>{cart?.name}</AppText>
                      </Col>
                      <Col>
                        <AppTag
                          title={`Tổng sản phẩm: ${NumberFormat(cart?.totalElement ?? 0)}`}
                        />
                      </Col>
                    </Row>
                  </Col>
                  <Col>
                    <Row gutter={[12, 12]}>
                      {cart?.statusElement?.map((status: any, index) => (
                        <Col key={index}>
                          <AppTag
                            color={status?.color}
                            title={
                              status
                                ? `${status.name}: ${NumberFormat(status?.metadata)}`
                                : 'Trống'
                            }
                          />
                        </Col>
                      ))}
                    </Row>
                  </Col>
                </Row>
              }
            >
              <InventoriesChildren
                cartType={cart}
                warehouse={item}
                activePanel={activeWarehousePanel}
                searchParams={searchParams}
              />
            </Panel>
          ))}
        </AppCollapse>
      </div>
    </>
  );
};

export default WarehousePanelChildren;
