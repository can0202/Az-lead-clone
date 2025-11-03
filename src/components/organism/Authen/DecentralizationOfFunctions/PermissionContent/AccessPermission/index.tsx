import { Col, Row } from 'antd';
import { useEffect, useState } from 'react';

import AppSwitch from 'components/atoms/AppSwitch';
import AppText from 'components/atoms/AppText';
import AppTypo from 'components/atoms/AppTypo';

import { PermissionType } from '..';
type AccessPermissionType = {
  isSystem: boolean;
  submitData: Array<any>;
  handleChange: (checked: boolean, permissionType: PermissionType) => void;
  setDisabled: (value: boolean) => void;
};
const AccessPermission = (props: AccessPermissionType) => {
  const { isSystem, submitData, handleChange, setDisabled } = props;
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    if (submitData) {
      const access = submitData.find(
        (item) => item.metadata === PermissionType.ACCESS,
      );
      setChecked(access?.value ? true : false);
      setDisabled(access?.value ? false : true);
    }
  }, [submitData]);

  return (
    <Row align={'middle'} justify={'space-between'}>
      <Col>
        <AppTypo variant="p-lg-semi">Hoạt động chức năng</AppTypo>
      </Col>
      <Col>
        <AppSwitch
          disabled={isSystem}
          checked={checked}
          onChange={(checked) => {
            handleChange(checked, PermissionType.ACCESS);
          }}
        />
      </Col>
    </Row>
  );
};
export default AccessPermission;
