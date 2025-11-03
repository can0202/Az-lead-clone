import { Checkbox, Col, Row } from 'antd';
import { memo } from 'react';

import AppSelect from 'components/atoms/AppSelect';
import AppCheckbox from 'components/atoms/AppCheckbox';
import AppText from 'components/atoms/AppText';
import IntlMessages from '@crema/utility/IntlMessages';

import styles from './style.module.scss';
import useStep1 from './useStep1';

type PropsTypes = {
  current: number;
  propertyCodeConditions: any;
  handleChangePropertyCodeConditions: (conditions: Array<any>) => void;
};

const Step1 = (props: PropsTypes) => {
  const {
    current,
    propertyCodeConditions,
    handleChangePropertyCodeConditions,
  } = props;
  const { propertyList } = useStep1(current);
  return (
    <>
      <Row gutter={[16, 16]}>
        <Col xs={24}>
          <Row gutter={[8, 8]}>
            <Col>
              <AppText strong style={{ fontSize: 16 }}>
                <IntlMessages id="common.selectedList" />
              </AppText>
            </Col>
            <Col xs={24}>
              <AppSelect
                className={styles.merge_select}
                options={propertyList}
                value={propertyCodeConditions}
                mode="multiple"
                onChange={(e) => {
                  handleChangePropertyCodeConditions(e);
                }}
                maxTagCount={null}
                style={{ width: '100%', height: 100 }}
              />
            </Col>
          </Row>
        </Col>
        <Col xs={24}>
          <Row gutter={[8, 8]}>
            <Col>
              <AppText strong style={{ fontSize: 16 }}>
                <IntlMessages id="common.selectTheDuplicateCheckCondition" />
              </AppText>
              <span style={{ color: 'red' }}> *</span>
            </Col>
            <Col xs={24} className={styles.checkbox_group}>
              <Checkbox.Group
                value={propertyCodeConditions}
                className={styles.checkbox_group}
                style={{ width: '100%' }}
                onChange={(e) => {
                  handleChangePropertyCodeConditions(e);
                }}
              >
                {propertyList?.map((item) => {
                  return (
                    <AppCheckbox key={item.value} value={item.value}>
                      {item.label}
                    </AppCheckbox>
                  );
                })}
              </Checkbox.Group>
            </Col>
          </Row>
        </Col>
      </Row>
    </>
  );
};
export default memo(Step1);
