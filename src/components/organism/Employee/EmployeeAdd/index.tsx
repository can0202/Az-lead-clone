/* eslint-disable @next/next/no-img-element */
import { Col, Radio, Row, Spin } from 'antd';
import { useIntl } from 'react-intl';
import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { debounce } from 'lodash';
import { FormInstance } from 'antd/lib';
import { LoadingOutlined } from '@ant-design/icons';

import AppForm from 'components/atoms/AppForm';
import AppFormItem from 'components/atoms/AppFormItem';
import AppInput from 'components/atoms/AppInput';
import SearchImg from 'assets/icon/search.png';
import AppNotFound from 'components/molecules/AppNotFound';
import { onGetUserCMSByUsername } from 'redux/actions/Employees';
import AppSearchEmployee from 'components/molecules/AppSearchEmployee';
import AppCard from 'components/atoms/AppCard';
import AppCheckbox from 'components/atoms/AppCheckbox';
import AppParagraph from 'components/atoms/AppPharagraph';
import AppLoader from '@crema/components/AppLoader';
import AppText from 'components/atoms/AppText';
import { AppModalProps } from 'components/molecules/AppModalV3';
import AppAvatar from 'components/atoms/AppAvatar';
import Validators from 'shared/validators';

import styles from './styles.module.scss';

type Props = {
  form: FormInstance;
  handleChangeModalProps: (values: AppModalProps) => void;
};
const EmployeeAdd = (props: Props) => {
  const { form, handleChangeModalProps } = props;
  const dispatch = useDispatch();
  const { messages } = useIntl();
  const [metaData, setMetaData] = useState<Array<any> | []>([]);
  const [user, setUser] = useState<any>();
  const [status, setStatus] = useState<any>();
  const [username, setUserName] = useState('');
  const [loading, setLoading] = useState(false);
  const [checked, setChecked] = useState(false);
  const resetUserState = () => {
    setUser(null);
    setMetaData([]);
    form.setFieldsValue({
      authUserId: null,
      positionCode: null,
      employees: false,
    });
    handleChangeModalProps({ disabled: true });
    setStatus(null);
    setUserName(null);
    setChecked(false);
  };
  const handleSearch = debounce(async (e) => {
    const username = e.target.value.trim();
    if (!username) {
      resetUserState();
      return;
    }

    const isValidEmail = await Validators.Email(username)
      .then(() => true)
      .catch(() => false);

    if (!isValidEmail) {
      resetUserState();
      return;
    }
    setLoading(true);
    const res: any = await dispatch(onGetUserCMSByUsername(username));
    const user = res?.userDTO;
    const metaData = res?.metaData || [];
    form.setFieldsValue({
      authUserId: null,
      positionCode: metaData[0]?.code,
    });
    setUser(user);
    setStatus(user?.status);
    setMetaData(res?.metaData);
    setUserName(username);
    setLoading(false);
    setChecked(false);
    form.setFieldsValue({ employees: false });
  }, 300);

  const handleChangeCheckbox = (e) => {
    const checked = e.target.checked;
    setChecked(checked);
    if (checked) {
      form.setFieldsValue({ authUserId: user?.authUserId });
    }
    handleChangeModalProps({
      disabled: !checked,
    });
  };

  console.log('user', user);

  const dot = (
    <div
      style={{
        height: '20px',
        width: '6px',
        display: 'flex',
        alignItems: 'center',
      }}
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="6"
        height="6"
        viewBox="0 0 6 6"
        fill="none"
      >
        <circle cx="3" cy="3" r="3" fill="#9FA6AD" />
      </svg>
    </div>
  );
  return (
    <AppForm form={form} className={styles.employee_add_form}>
      <AppFormItem name={'username'}>
        <AppInput
          autoComplete="off"
          type="text"
          onChange={handleSearch}
          prefix={<img src={SearchImg.src} alt="search" />}
          placeholder={messages['common.searchUserNameHint'] as string}
        />
      </AppFormItem>
      {loading && <AppLoader />}
      {user && !loading && (
        <AppCard
          className={styles.app_card_employee}
          styles={{
            body: {
              padding: 12,
            },
          }}
        >
          <Row gutter={[8, 8]} justify="center" align="middle" wrap={false}>
            <Col flex={'auto'}>
              <Row wrap={false} gutter={16}>
                <Col flex={'none'}>
                  <AppAvatar avatar={user?.avatar} name={user?.name} />
                </Col>
                <Col flex={'auto'} className="info">
                  <AppParagraph strong>{user?.name ?? '-'}</AppParagraph>
                  <AppParagraph type="secondary" ellipsis>
                    <div
                      style={{
                        display: 'flex',
                        flexDirection: 'row',
                        gap: '4px',
                      }}
                    >
                      {user?.phone || ''}{' '}
                      {user?.userName && user?.phone ? dot : ''}{' '}
                      <span className="limit-text limit-text-1">
                        {user?.userName || ''}
                      </span>
                    </div>
                  </AppParagraph>
                  {status && status?.code !== '3' && (
                    <div
                      className="status"
                      style={{
                        backgroundColor: `#${status?.color + 20}`,
                      }}
                    >
                      <AppText style={{ color: `#${status?.color}` }}>
                        {status?.name}
                      </AppText>
                      {status?.code === '1' ? (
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
                            d="M15.4112 5.77919C15.6712 6.00619 15.698 6.40102 15.471 6.66104L8.92338 14.161C8.80469 14.297 8.63302 14.375 8.45255 14.375C8.27208 14.375 8.10042 14.297 7.98173 14.161L5.36268 11.161C5.13567 10.901 5.16244 10.5062 5.42247 10.2792C5.6825 10.0522 6.07732 10.0789 6.30433 10.339L8.45255 12.7997L14.5293 5.83897C14.7564 5.57894 15.1512 5.55218 15.4112 5.77919Z"
                            fill="#1F9958"
                          />
                        </svg>
                      ) : (
                        <Spin
                          indicator={
                            <LoadingOutlined
                              style={{
                                fontSize: 16,
                                color: `#${status?.color}`,
                                fill: '#CED3D9',
                              }}
                              spin
                            />
                          }
                        />
                      )}
                    </div>
                  )}
                </Col>
              </Row>
            </Col>
            <Col>
              {metaData?.length ? (
                <AppFormItem name={'employees'} valuePropName="checked">
                  <AppCheckbox
                    style={{ marginLeft: 8 }}
                    onChange={handleChangeCheckbox}
                    className={styles.checkbox_employee}
                  />
                </AppFormItem>
              ) : (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                >
                  <path
                    fill-rule="evenodd"
                    clip-rule="evenodd"
                    d="M18.4933 6.93502C18.8053 7.20743 18.8374 7.68122 18.565 7.99325L10.7079 16.9933C10.5654 17.1564 10.3594 17.25 10.1429 17.25C9.9263 17.25 9.72031 17.1564 9.57788 16.9933L6.43502 13.3933C6.16261 13.0812 6.19473 12.6074 6.50677 12.335C6.8188 12.0626 7.29259 12.0947 7.565 12.4068L10.1429 15.3596L17.435 7.00677C17.7074 6.69473 18.1812 6.66261 18.4933 6.93502Z"
                    fill="#121111"
                  />
                </svg>
              )}
            </Col>
          </Row>
        </AppCard>
      )}
      {checked && !loading && (
        <Row gutter={[0, 16]} style={{ marginTop: 16 }}>
          <Col xs={24}>
            <AppParagraph strong>Chọn vai trò tham gia</AppParagraph>
          </Col>
          <Col xs={24}>
            <AppFormItem name={'positionCode'}>
              <Radio.Group
                defaultValue={metaData[0]?.code}
                className={styles.radio_employee_role}
              >
                {metaData?.map((item) => (
                  <Radio
                    value={item?.code}
                    style={{ marginRight: 64 }}
                    key={item?.code}
                  >
                    {item?.name}
                  </Radio>
                ))}
              </Radio.Group>
            </AppFormItem>
          </Col>
          <AppFormItem name={'authUserId'} />
        </Row>
      )}
      <AppNotFound
        hide={!(username && !user)}
        searchWithDefaultValues={false}
      />
      <AppSearchEmployee
        hide={!(!username && !user)}
        isDisplayDescription={false}
      />
    </AppForm>
  );
};

export default EmployeeAdd;
