import { Collapse, CollapseProps, Radio } from 'antd';

import AppCollapse from 'components/atoms/AppCollapse';
import AppText from 'components/atoms/AppText';

import { PermissionType } from '..';
import styles from './style.module.scss';

type AuthDecentralizeDataProps = {
  disabled: boolean;
  areaLevel: any;
  handleChange: (checked: boolean, permissionType: PermissionType) => void;
};

const AuthDecentralizeData = (props: AuthDecentralizeDataProps) => {
  const { disabled, areaLevel, handleChange } = props;
  const options = [
    { label: 'Cá nhân', value: '1', id: 1 },
    { label: 'Bộ phận, phòng ban', value: '2', id: 2 },
    { label: 'Công ty', value: '3', id: 3 },
  ];

  return (
    <Radio.Group
      disabled={disabled}
      value={areaLevel?.value}
      onChange={(e) => handleChange(e.target.value, PermissionType.areaLevel)}
    >
      {options.map((option: any) => (
        <Radio
          key={option.value}
          value={option.value}
          style={{ width: '100%', marginBottom: 8 }}
        >
          {option.label}
        </Radio>
      ))}
    </Radio.Group>
  );
};
type PropsTypes = {
  isSystem: boolean;
  disabled: boolean;
  submitData: Array<any>;
  handleChange: (checked: boolean, permissionType: PermissionType) => void;
};
const DataPermission = (props: PropsTypes) => {
  const { Panel } = Collapse;
  const { isSystem, disabled, submitData, handleChange } = props;
  const areaLevel = submitData.find((item) => item.metadata === 'areaLevel');
  const collapseItems = [
    {
      key: '1',
      label: (
        <AppText strong ellipsis style={{ marginLeft: -8 }}>
          Phân quyền dữ liệu
        </AppText>
      ),
      children: (
        <AuthDecentralizeData
          disabled={disabled || isSystem}
          areaLevel={areaLevel}
          handleChange={handleChange}
        />
      ),
    },
  ];

  const items: CollapseProps['items'] = [
    {
      key: '1',
      label: 'Phân quyền dữ liệu',
      children: (
        <AuthDecentralizeData
          disabled={disabled || isSystem}
          areaLevel={areaLevel}
          handleChange={handleChange}
        />
      ),
    },
  ];
  return (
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
  );
};

export default DataPermission;
