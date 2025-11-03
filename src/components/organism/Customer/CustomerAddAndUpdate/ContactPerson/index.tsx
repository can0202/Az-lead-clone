import { Col, Row } from 'antd';

import { pageSize } from 'shared/constants/AppConst';
import AppTable from 'components/atoms/AppTable';
import AppModalV3 from 'components/molecules/AppModalV3';

import useContactPerson from './useContactPerson';

type PropsTypes = {
  customerContacts: Array<any>;
  handleSetFormData: (dataItems: Array<{ key: string; value: any }>) => void;
  isClick?: boolean;
  setIsClick?: any;
};
const ContactPerson = (props: PropsTypes) => {
  const { customerContacts, handleSetFormData, isClick, setIsClick } = props;
  const { dataSource, columns, isOpen, modalInfo, current, setCurrent } =
    useContactPerson(customerContacts, handleSetFormData, isClick, setIsClick);

  return (
    <Row gutter={[16, 0]}>
      <AppModalV3
        open={isOpen}
        styles={{
          body: {
            height: 280,
          },
        }}
        {...modalInfo}
      />
      <Col xs={24} hidden={dataSource?.length == 0}>
        <AppTable
          style={{ marginTop: 0 }}
          total={dataSource?.length}
          pageSize={pageSize.DEFAULT}
          bordered={false}
          scroll={{ x: 'max-content' }}
          columns={columns}
          isFullScreen={false}
          dataSource={dataSource}
          current={current}
          setCurrent={setCurrent}
        />
      </Col>
    </Row>
  );
};

export default ContactPerson;
