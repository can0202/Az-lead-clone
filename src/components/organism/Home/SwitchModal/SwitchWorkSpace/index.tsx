import { Col, Radio, Row } from 'antd';
import { memo } from 'react';

import AppText from 'components/atoms/AppText';

import styles from '../../style.module.scss';
import RadioItem from '../RadioItem';

type PropsTypes = {
  currentUser: any;
  cardItems: Array<any>;
  handleClickItem: (item: any) => void;
};
const SwitchWorkSpace = (props: PropsTypes) => {
  const { currentUser, cardItems, handleClickItem } = props;
  const focusId = currentUser?.currentLoginShop?.code;
  return (
    <Row
      gutter={[0, 24]}
      className={
        cardItems?.length > 0
          ? styles.switch_workspace
          : styles.switch_workspace_empty
      }
    >
      {cardItems?.length > 0 && (
        <Col xs={24}>
          <AppText>Vui lòng chọn Workspace bạn muốn vào</AppText>
        </Col>
      )}
      <Col xs={24}>
        <Radio.Group
          className={styles.radio_group}
          defaultValue={focusId}
          onChange={(e) => {
            handleClickItem(e.target.value);
          }}
        >
          {cardItems?.map((item: any, index: number) => {
            return (
              <Radio key={index} value={item.code}>
                <RadioItem
                  avatar={item?.avatar}
                  name={item?.name}
                  item={item}
                />
              </Radio>
            );
          })}
        </Radio.Group>
      </Col>
    </Row>
  );
};

export default memo(SwitchWorkSpace);
