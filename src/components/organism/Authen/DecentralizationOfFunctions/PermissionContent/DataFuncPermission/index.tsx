import { Checkbox, Row } from 'antd';
import React from 'react';

import { renderCheckBoxItem } from '../FuncPermission';

type PropsTypes = {
  disabled: boolean;
  isSystem: boolean;
  checkboxValues: Array<any>;
  funcPermissions: Array<any>;
  handleChangeCheckbox: (code: string, item: any) => void;
};

const DataFuncPermission = (props: PropsTypes) => {
  const {
    disabled,
    isSystem,
    checkboxValues,
    funcPermissions,
    handleChangeCheckbox,
  } = props;
  return (
    <Checkbox.Group value={checkboxValues} disabled={disabled || isSystem}>
      <Row gutter={[0, 8]}>
        {funcPermissions?.map((item) => {
          const isDisabled =
            checkboxValues.includes('HD4-HT') && item.code === 'HD3-HT';
          return renderCheckBoxItem(item, handleChangeCheckbox, isDisabled);
        })}
      </Row>
    </Checkbox.Group>
  );
};

export default DataFuncPermission;
