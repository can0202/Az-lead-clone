import { Tabs, Tooltip } from 'antd';
import { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';

import AppText from 'components/atoms/AppText';
import IntlMessages from '@crema/utility/IntlMessages';
import { onGetFormDetail } from 'redux/actions/Form';
import AppTabs from 'components/atoms/AppTabs';

import ContentTab1 from './ContentTab1';
import ContentTab2 from './ContentTab2';
type PropsTypes = {
  record: any;
};
const FormViewDetail = (props: PropsTypes) => {
  const { record } = props;
  const [loading, setLoading] = useState(false);
  const [dataSource, setDataSource] = useState<Array<any>>([]);
  const dispatch = useDispatch();

  const fetchSystemProperties = async () => {
    setLoading(true);
    let dataSource: Array<any> = [];
    const formCode = record?.code;
    const res: any = await dispatch(onGetFormDetail(formCode, true));
    if (res) {
      const { configProperties = [] } = res;
      dataSource?.push(...configProperties);
    }
    dataSource = dataSource?.map((item: any, index: number) => ({
      ...item,
      id: item?.code,
      key: item?.code ? item?.code : index,
      code: item?.code,
      index: index,
    }));
    setDataSource(dataSource);
    setLoading(false);
  };

  useEffect(() => {
    fetchSystemProperties();
  }, [record]);

  return (
    <AppTabs defaultActiveKey={'1'} destroyInactiveTabPane>
      <Tabs.TabPane
        tab={<IntlMessages id="common.generalInfomation" />}
        key="1"
      >
        <ContentTab1 record={record} />
      </Tabs.TabPane>
      <Tabs.TabPane tab={<IntlMessages id="common.detailInfomation" />} key="2">
        <ContentTab2 dataSource={dataSource} loading={loading} />
      </Tabs.TabPane>
    </AppTabs>
  );
};
export default FormViewDetail;
