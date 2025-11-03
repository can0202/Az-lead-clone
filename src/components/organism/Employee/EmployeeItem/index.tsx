import { Avatar, Checkbox, Col, List, Row, Radio } from 'antd';
import { useIntl } from 'react-intl';
import { CheckOutlined } from '@ant-design/icons';
import Image from 'next/image';
import { CheckboxChangeEvent } from 'antd/lib/checkbox';

import AppTypo from 'components/atoms/AppTypo';
import AppFormItem from 'components/atoms/AppFormItem';
import IconCheckOutline from 'assets/employees/IconCheckOutline.svg';
import DotGreen from 'assets/employees/DotGreen.svg';
import DotRed from 'assets/employees/DotRed.svg';
import DotGray from 'assets/employees/DotGray.svg';
import EmptyAvatar from 'assets/profile/empty-avatar.svg';

import styles from './style.module.scss';

type EmployeeItemProps = {
  item: any;
  checked?: any;
  setChecked?: any;
  metaData?: any;
};
const EmployeeItem = (props: EmployeeItemProps) => {
  const { item, checked, setChecked, metaData } = props;
  const { messages } = useIntl();
  const { status, basicUserInfoDTO } = item;
  const statusMessages: { [key: string]: string } = {
    '1': messages['common.publish'] as string,
    '2': messages['common.waitingSubmit'] as string,
  };

  const displayContent =
    metaData && metaData.length !== 0 ? 'unActive' : 'active';

  const handleCheckboxChange = (e: CheckboxChangeEvent) => {
    setChecked(e.target.checked);
  };

  return (
    <>
      <List.Item key={basicUserInfoDTO?.ssoId}>
        <List.Item.Meta
          avatar={
            <>
              <Row gutter={[16, 16]} align={'middle'}>
                <Col className={styles.employees_item_checkbox}>
                  {displayContent === 'unActive' && (
                    // dataSource?.metaData !== null &&
                    <Checkbox
                      value={basicUserInfoDTO?.ssoId}
                      defaultChecked={checked}
                      onChange={handleCheckboxChange}
                    />
                  )}
                  {(displayContent === 'active' && status?.code === '1') ||
                    (status?.code === '2' && (
                      // dataSource?.metaData === null &&
                      <div className={styles.icon_checked}>
                        <Image src={IconCheckOutline} alt="checked" />
                      </div>
                    ))}
                </Col>
                <Col>
                  <Avatar
                    size={48}
                    src={basicUserInfoDTO?.avatar ?? EmptyAvatar.src}
                  />
                </Col>
              </Row>
            </>
          }
          title={basicUserInfoDTO?.fullName ?? '-'}
          description={
            <>
              <p>
                <Row gutter={[8, 8]}>
                  <Col>{basicUserInfoDTO?.phone ?? '-'}</Col>
                  <Col>
                    <Image src={DotGray} alt="checked" />
                  </Col>
                  <Col>{basicUserInfoDTO?.email ?? '-'}</Col>
                </Row>
              </p>
            </>
          }
        />
        {status && ['1', '2'].includes(status.code) && (
          <>
            <Row className={styles.employees_item_status} justify={'start'}>
              <div
                style={{ color: `#${status?.color}` }}
                className={styles.icon_checked}
              >
                {status.code === '1' ? (
                  <Image src={DotGreen} alt="active" />
                ) : (
                  <Image src={DotRed} alt="unActive" />
                )}
              </div>
              {statusMessages[status.code]}
            </Row>
          </>
        )}
      </List.Item>
    </>
  );
};

export default EmployeeItem;
