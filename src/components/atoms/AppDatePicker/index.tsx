import { ConfigProvider, DatePicker, DatePickerProps } from 'antd';
import viVN from 'antd/es/locale/vi_VN'; // Import Vietnamese locale

import { dateTimeFormat } from 'shared/constants/AppConst';
import CalendarImg from 'assets/icon/Calendar.png';

import styles from './style.module.scss';

import 'antd/dist/reset.css'; // Import Ant Design's styles
import 'dayjs/locale/vi'; // Import dayjs Vietnamese locale

const AppDatePicker = (props: DatePickerProps) => {
  return (
    <ConfigProvider locale={viVN}>
      <DatePicker
        className={styles.app_date_picker}
        format={dateTimeFormat[0]}
        placeholder={'dd/mm/yyyy'}
        {...props}
        suffixIcon={<img src={CalendarImg.src} alt="" />}
      />
    </ConfigProvider>
  );
};

export default AppDatePicker;
