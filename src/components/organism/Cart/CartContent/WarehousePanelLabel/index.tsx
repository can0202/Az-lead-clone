import { Col, Row, Tooltip } from 'antd';

import AppTag from 'components/atoms/AppTag';
import AppText from 'components/atoms/AppText';

import styles from './index.module.scss';
type PropsProps = {
  item: any;
};
const WarehousePanelLabel = (props: PropsProps) => {
  const { item } = props;
  return (
    <div className={styles.cart_content_label}>
      <Row gutter={[12, 12]} align="middle">
        <Col xs={24}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <div className="icon">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="none"
              >
                <path
                  d="M18.3332 18.3334L1.6665 18.3334"
                  stroke="#6C6868"
                  stroke-linecap="round"
                />
                <path
                  d="M2.5 18.3334V9.45604C2.5 8.74195 2.80537 8.06194 3.33909 7.58752L8.33909 3.14307C9.2863 2.3011 10.7137 2.3011 11.6609 3.14307L16.6609 7.58752C17.1946 8.06194 17.5 8.74195 17.5 9.45604V18.3334"
                  stroke="#6C6868"
                  stroke-linecap="round"
                />
                <path
                  d="M8.3335 7.5H11.6668"
                  stroke="#6C6868"
                  stroke-linecap="round"
                />
                <path
                  d="M7.5 12.9166H12.5"
                  stroke="#6C6868"
                  stroke-linecap="round"
                />
                <path
                  d="M7.5 15.4166H12.5"
                  stroke="#6C6868"
                  stroke-linecap="round"
                />
                <path
                  d="M15 18.3333V13.3333C15 11.762 15 10.9763 14.5118 10.4882C14.0237 10 13.238 10 11.6667 10H8.33333C6.76198 10 5.97631 10 5.48816 10.4882C5 10.9763 5 11.762 5 13.3333V18.3333"
                  stroke="#6C6868"
                />
              </svg>
            </div>
            <Tooltip title={item?.name}>
              <AppText
                ellipsis
                strong
                style={{
                  maxWidth: '400px',
                  background: '#f5f5f5',
                  padding: '2px 8px',
                  borderRadius: '8px',
                }}
              >
                {item?.name}
              </AppText>
            </Tooltip>
          </div>
        </Col>
        <Col xs={24}>
          <Row gutter={[4, 4]}>
            {item?.statusElement?.map((status: any, index) => (
              <Col key={index}>
                <AppTag
                  style={{ background: `#f5f5f5` }}
                  color={status?.color}
                  title={
                    status ? `${status?.name}: ${status?.metadata}` : 'Trống'
                  }
                />
              </Col>
            ))}
          </Row>
        </Col>
      </Row>
    </div>
  );
};

export default WarehousePanelLabel;
