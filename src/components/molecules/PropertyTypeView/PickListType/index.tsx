import { Col, Row } from 'antd';

import IntlMessages from '@crema/utility/IntlMessages';
import AppText from 'components/atoms/AppText';
import AppTable from 'components/atoms/AppTable';
import AppCheckbox from 'components/atoms/AppCheckbox';
import { pageSize } from 'shared/constants/AppConst';

type PropsTypes = {
  record: any;
};
const PickListType = (props: PropsTypes) => {
  const { record } = props;
  const dataSource: Array<any> = [];
  const columns: any = [
    {
      title: 'STT',
      dataIndex: 'index',
      width: 100,
      align: 'center',
    },
    {
      title: 'Giá trị',
      dataIndex: 'value',
      width: 'auto',
    },
  ];
  record?.configPickList?.configPickListOptions?.forEach(
    (item: any, index: number) => {
      const options = {
        index: index + 1,
        value: item?.name,
        key: index + 1,
      };
      dataSource?.push(options);
    },
  );

  return (
    <>
      <Row gutter={[16, 16]}>
        <Col xs={24}>
          <Row gutter={[0, 8]}>
            <Col xs={24}>
              <AppCheckbox
                checked={record?.isRequired}
                // disabled={record?.isRequired}
                disabled
              >
                <IntlMessages id="common.required" />
              </AppCheckbox>
            </Col>
            <Col xs={24}>
              <AppCheckbox
                // disabled={record?.isMultiChoice}
                disabled
                checked={record?.isMultiChoice}
              >
                <IntlMessages id={'common.acceptMultiChoice'} />
              </AppCheckbox>
            </Col>
          </Row>
        </Col>
      </Row>
    </>
  );
};
export default PickListType;
