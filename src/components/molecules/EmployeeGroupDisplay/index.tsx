import { GroupProps } from 'antd/es/avatar';

import AppPopover from 'components/atoms/AppPopover';
import AppText from 'components/atoms/AppText';

import EmployeeGroupLoadMore from '../EmployeeGroupLoadMore';

type EmployeeGroupDisplayProps = {
  items: Array<any>;
};
const EmployeeGroupDisplay = (
  props: EmployeeGroupDisplayProps & GroupProps,
) => {
  const { items } = props;
  return (
    <div>
      <AppPopover
        title={items?.length ? <EmployeeGroupLoadMore items={items} /> : ''}
        style={{ cursor: 'pointer' }}
        overlayClassName="avatar-card-popover"
        trigger={'hover'}
        zIndex={99999}
      >
        <AppText ellipsis>
          {items?.length
            ? items?.map((item) => item?.name || item?.code).join(', ')
            : '-'}
        </AppText>
      </AppPopover>
    </div>
  );
};

export default EmployeeGroupDisplay;
