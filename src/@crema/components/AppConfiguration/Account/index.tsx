import { Checkbox, Col, List, Radio, Row } from 'antd';
import useAccount from './useAccount';

import { AppConfigType } from '../types';
import styles from './index.module.scss';
import AccountItem from './AccountItem';
import AppLoader from '@crema/components/AppLoader';
import AppForm from 'components/atoms/AppForm';
import AppFormItem from 'components/atoms/AppFormItem';
import AppTypo from 'components/atoms/AppTypo';

type AccountProps = {
  activeKey: AppConfigType;
  handleChangeSubmitData: (key: AppConfigType, data: any) => void;
  setSubmitDataDefault: (data: any) => void;
};

const Account = (props: AccountProps) => {
  const { activeKey, handleChangeSubmitData, setSubmitDataDefault } = props;
  const {
    form,
    loading,
    userModeAccounts,
    enterpriseModeAccounts,
    handleChangeDefaultAccount,
  } = useAccount(activeKey, handleChangeSubmitData, setSubmitDataDefault);
  // if (loading) return <AppLoader />;
  return (
    <div className={styles.account}>
      <AppForm form={form}>
        <Row gutter={[0, 24]}>
          <Col xs={24}>
            <AppTypo variant="h4">
              Việc chọn tài khoản ở Cấu hình tài khoản sẽ giúp bạn đăng nhập
              nhanh vào ứng dụng cho những lần đăng nhập sau khi lưu cấu hình
              tài khoản.
            </AppTypo>
          </Col>
          <Col xs={24}>
            <AppFormItem name="isAutoLogin" valuePropName="value">
              <Checkbox.Group
                className={styles.radio_group}
                onChange={(checkedValues) => {
                  if (checkedValues.length > 0) {
                    form.setFieldsValue({
                      isAutoLogin: [checkedValues[checkedValues.length - 1]],
                    });
                    handleChangeDefaultAccount(
                      [checkedValues[checkedValues.length - 1]][0].toString(),
                      true,
                    );
                  } else {
                    form.setFieldsValue({ isAutoLogin: [] });
                    handleChangeDefaultAccount('', true);
                  }
                }}
              >
                <Row gutter={[0, 8]}>
                  {userModeAccounts?.map((item: any, index: number) => {
                    return (
                      <>
                        <Col xs={24}>
                          <label
                            style={{
                              fontWeight: 400,
                              color: '#7C8288',
                              fontSize: 16,
                            }}
                          >
                            {item?.workspace?.name}
                          </label>
                        </Col>
                        <Col xs={24}>
                          <Row gutter={[12, 12]}>
                            {item?.roleAccounts?.map(
                              (item: any, index: number) => (
                                <Col xs={24} md={12} lg={8} key={index}>
                                  <Checkbox
                                    style={{ width: '100%' }}
                                    key={item?.employeeDepartmentKey}
                                    value={item?.employeeDepartmentKey}
                                  >
                                    <AccountItem item={item} />
                                  </Checkbox>
                                </Col>
                              ),
                            )}
                          </Row>
                        </Col>
                      </>
                    );
                  })}
                </Row>
              </Checkbox.Group>
            </AppFormItem>
          </Col>
        </Row>
      </AppForm>
    </div>
  );
};
export default Account;
