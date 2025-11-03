import { Col, Row } from 'antd';
import { memo } from 'react';
import { useSelector } from 'react-redux';

import AppCardInfo from 'components/molecules/AppCardInfo';
import { AppState } from 'redux/store';

type PropsTypes = {
  selectedRole?: any;
  cardItems: Array<any>;
  setSelectedRole: (item: any) => void;
};
const Roles = (props: PropsTypes) => {
  const { cardItems, selectedRole, setSelectedRole } = props;
  return (
    <Row gutter={[0, 12]} className="role">
      {cardItems?.map((item: any, index: number) => {
        const title = `${item?.position ? item?.position?.name : ''} - ${item?.department ? item?.department?.name : ''}`;
        return (
          <Col xs={24} key={index}>
            <AppCardInfo
              item={item}
              isActive={selectedRole?.department.code === item.department.code}
              imageUrl={item.avatar}
              title={title}
              name={item?.position?.name}
              onClick={setSelectedRole}
            />
          </Col>
        );
      })}
    </Row>
  );
};
export default memo(Roles);
