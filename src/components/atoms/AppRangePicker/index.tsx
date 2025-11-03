import { ConfigProvider, DatePicker } from 'antd';
import { RangePickerProps } from 'antd/es/date-picker';
import clsx from 'clsx';
import viVN from 'antd/es/locale/vi_VN'; // Vietnamese locale

import { dateTimeFormat } from 'shared/constants/AppConst';

import styles from './style.module.scss';

import 'antd/dist/reset.css'; // Ant Design styles

const AppRangePicker = (props: RangePickerProps) => {
  const { RangePicker } = DatePicker;
  return (
    <ConfigProvider locale={viVN}>
      <RangePicker
        className={clsx({
          [styles.rangepicker_default]: true,
        })}
        getPopupContainer={(trigger) => trigger.parentElement}
        format={dateTimeFormat[0]}
        placeholder={['dd/mm/yyyy', 'dd/mm/yyyy']}
        {...props}
      />
    </ConfigProvider>
  );
};

export default AppRangePicker;
