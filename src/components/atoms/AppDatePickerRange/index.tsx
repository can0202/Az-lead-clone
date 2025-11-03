import { ConfigProvider, DatePicker } from 'antd';
import viVN from 'antd/es/locale/vi_VN'; // Import Vietnamese locale
import { RangePickerProps } from 'antd/lib/date-picker';

import { dateTimeFormat } from 'shared/constants/AppConst';
import CalendarImg from 'assets/icon/Calendar.png';

import styles from './style.module.scss';

import 'antd/dist/reset.css';
import 'dayjs/locale/vi';

const { RangePicker } = DatePicker;

const AppDatePickerRange = (props: RangePickerProps) => {
  return (
    <ConfigProvider locale={viVN}>
      <RangePicker
        className={styles.app_date_picker}
        format={dateTimeFormat[0]}
        suffixIcon={<img src={CalendarImg.src} alt="" />}
        separator="-"
        placeholder={['dd/mm/yyyy', 'dd/mm/yyyy'] as any}
        {...props}
      />
    </ConfigProvider>
  );
};

export default AppDatePickerRange;
