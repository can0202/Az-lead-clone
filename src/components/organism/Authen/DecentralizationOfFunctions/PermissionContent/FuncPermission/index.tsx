import { Col, Collapse, CollapseProps } from 'antd';
import { useEffect, useState } from 'react';

import AppCheckbox from 'components/atoms/AppCheckbox';

import { PermissionType } from '..';
import DataFuncPermission from '../DataFuncPermission';
export const renderCheckBoxItem = (
  item: any,
  handleChangeCheckbox: (code: string, item: any) => void,
  isDisabled: boolean,
) => {
  const subActions: Array<any> = item?.subActions || [];
  return (
    <Col xs={24}>
      <AppCheckbox
        value={item.code}
        disabled={isDisabled}
        onChange={(e) => {
          const newSubAccions: Array<any> = subActions;
          const checked = e.target.checked;
          if (!checked && subActions?.length > 0) {
            newSubAccions.map((sub: any) => (sub.value = false));
          }
          const updatedItem = {
            ...item,
            value: checked,
            subActions: newSubAccions,
          };
          handleChangeCheckbox(item.code, updatedItem);
        }}
      >
        {item.name}
      </AppCheckbox>
      {subActions?.length > 0 &&
        subActions?.map((subAction: any, index) => (
          <AppCheckbox
            key={index}
            value={subAction.code}
            style={{ paddingLeft: 24, width: '100%', marginTop: 8 }}
            onChange={(e) => {
              const parentValue = e.target.checked ? true : item?.value;
              console.log('parentValue', parentValue);
              const subActions = item?.subActions || [];
              const newSubAccions = subActions?.map((sub: any) => {
                if (sub.code === subAction.code) {
                  return { ...sub, value: e.target.checked };
                }
                return sub;
              });
              const updatedItem = {
                ...item,
                subActions: newSubAccions,
                value: parentValue,
              };
              handleChangeCheckbox(item.code, updatedItem);
            }}
          >
            {subAction.name}
          </AppCheckbox>
        ))}
    </Col>
  );
};

type PropsTypes = {
  isSystem: boolean;
  disabled: boolean;
  submitData: Array<any>;
  setSubmitData: (data: any) => void;
};

const EDIT_CODE = 'HD4-HT';
const VIEW_DETAIL_CODE = 'HD3-HT';

const FuncPermission = (props: PropsTypes) => {
  const { isSystem, disabled, submitData, setSubmitData } = props;
  const [checkboxValues, setCheckboxValues] = useState<Array<any>>([]);
  const [funcPermissions, setFuncPermissions] = useState<Array<any>>([]);
  const itemViewDetail = funcPermissions.find(
    (item) => item.code === VIEW_DETAIL_CODE,
  );
  const { Panel } = Collapse;
  const getFilteredPermissions = (data, exclusions) =>
    data.filter((item) => !exclusions.includes(item.metadata));

  const extractValues = (permissions) => {
    return permissions.reduce((acc, item) => {
      acc.push({ code: item.code, value: item.value });
      const subActions = item.subActions || [];
      subActions.forEach((subAction) => {
        acc.push({ code: subAction.code, value: subAction.value });
      });
      return acc;
    }, []);
  };

  const getCheckedCodes = (values) =>
    values.filter((item) => item.value).map((item) => item.code);

  useEffect(() => {
    if (submitData) {
      const funcPermissions = getFilteredPermissions(submitData, [
        PermissionType.ACCESS,
        PermissionType.areaLevel,
      ]);
      const values = extractValues(funcPermissions);
      const checkedArr = getCheckedCodes(values);

      setCheckboxValues(checkedArr);
      setFuncPermissions(funcPermissions);
    }
  }, [submitData]);

  const handleChangeCheckbox = (code: string, updatedItem: any) => {
    const checked = updatedItem?.value;

    const newSubmitData = submitData?.map((item: any) => {
      const isCurrentCode = item?.code === code;
      const isHD3HT = item?.code === VIEW_DETAIL_CODE;

      if (code === EDIT_CODE) {
        if (isCurrentCode) {
          return updatedItem;
        }
        if (isHD3HT) {
          return {
            ...itemViewDetail,
            value: checked ? true : itemViewDetail.value,
          };
        }
      } else if (isCurrentCode) {
        return updatedItem;
      }

      return item;
    });
    setSubmitData(newSubmitData);
  };

  const items: CollapseProps['items'] = [
    {
      key: '1',
      label: 'Phân quyền chức năng',
      children: (
        <DataFuncPermission
          disabled={disabled}
          isSystem={isSystem}
          checkboxValues={checkboxValues}
          funcPermissions={funcPermissions}
          handleChangeCheckbox={handleChangeCheckbox}
        />
      ),
    },
  ];

  return (
    <>
      <Collapse
        items={items}
        defaultActiveKey={['1']}
        bordered={false}
        expandIcon={({ isActive }) => (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="20"
            height="20"
            viewBox="0 0 20 20"
            fill="none"
          >
            <path
              fill-rule="evenodd"
              clip-rule="evenodd"
              d="M10.0001 2.2915C5.74289 2.2915 2.29175 5.74264 2.29175 9.99984C2.29175 14.257 5.74289 17.7082 10.0001 17.7082C14.2573 17.7082 17.7084 14.257 17.7084 9.99984C17.7084 5.74264 14.2573 2.2915 10.0001 2.2915ZM1.04175 9.99984C1.04175 5.05229 5.05253 1.0415 10.0001 1.0415C14.9476 1.0415 18.9584 5.05229 18.9584 9.99984C18.9584 14.9474 14.9476 18.9582 10.0001 18.9582C5.05253 18.9582 1.04175 14.9474 1.04175 9.99984ZM7.05814 8.3079C7.30222 8.06382 7.69795 8.06382 7.94202 8.3079L10.0001 10.366L12.0581 8.3079C12.3022 8.06382 12.6979 8.06382 12.942 8.3079C13.1861 8.55197 13.1861 8.9477 12.942 9.19178L10.442 11.6918C10.1979 11.9359 9.80222 11.9359 9.55814 11.6918L7.05814 9.19178C6.81406 8.9477 6.81406 8.55197 7.05814 8.3079Z"
              fill="#5E6368"
            />
          </svg>
        )}
      />
    </>
  );
};

export default FuncPermission;
