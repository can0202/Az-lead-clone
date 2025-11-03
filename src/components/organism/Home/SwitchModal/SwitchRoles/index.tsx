import { Col, Radio, Row } from 'antd';

import AppText from 'components/atoms/AppText';

import styles from '../../style.module.scss';
import RadioItem from '../RadioItem';
type PropsTypes = {
  currentUser: any;
  cardItems: Array<any>;
  handleClickItem: (item: any) => void;
};
const SwitchRoles = (props: PropsTypes) => {
  const { currentUser, cardItems, handleClickItem } = props;
  const currentShop = currentUser?.currentLoginShop;
  const currentWorkspace = currentUser?.currentLoginWorkSpaces;
  const focusId = `${currentShop.code}_${currentWorkspace.department?.code}_${currentWorkspace.position?.code}`;
  return (
    <Row gutter={[0, 24]}>
      <Col xs={24}>
        <AppText>Vui lòng chọn chức danh bạn muốn làm việc</AppText>
      </Col>
      <Col xs={24} className={styles.radio_group}>
        <Radio.Group
          defaultValue={focusId}
          onChange={(e) => {
            const item = cardItems?.find(
              (item: any) => item?.department?.code === e.target.id,
            );
            handleClickItem(item);
          }}
        >
          {cardItems?.map((item: any, index: number) => {
            const name = `${item?.position ? item?.position?.name : ''} - ${item?.department ? item?.department?.name : ''}`;
            const departmentCode = item?.department?.code;
            const currentLoginShopCode = currentUser?.currentLoginShop?.code;
            const positionCode = item?.position?.code;
            const value = `${currentLoginShopCode}_${departmentCode}_${positionCode}`;
            return (
              <Radio key={departmentCode} value={value} id={departmentCode}>
                <RadioItem avatar={item?.avatar} name={name} item={item} />
              </Radio>
            );
          })}
        </Radio.Group>
      </Col>
    </Row>
  );
};
export default SwitchRoles;
