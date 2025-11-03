import React, { useEffect, useRef, useState } from 'react';
import { useDispatch } from 'react-redux';
import { Row, Col } from 'antd';

import AppLoader from '@crema/components/AppLoader';
import {
  onGetPermissionsDetailByCode,
  onGetFunctionByCode,
} from 'redux/actions/Roles';
import { AppModalProps } from 'components/molecules/AppModalV3';

import PermissionContent from './PermissionContent';
import styles from './style.module.scss';
import MenuSideBar from './MenuSideBar';

type PropsTypes = {
  record: any;

  funcCode: string;
  setFuncCode: (code: string) => void;

  submitData: any;
  setSubmitData: (data: any) => void;

  submitDataDefault: any;
  setSubmitDataDefault: (data: any) => void;

  handleChangeModalProps: (props: AppModalProps) => void;
};

const DecentralizationOfFunctions = (props: PropsTypes) => {
  const {
    record,
    funcCode,
    setFuncCode,
    submitData,
    setSubmitData,
    submitDataDefault,
    setSubmitDataDefault,
    handleChangeModalProps,
  } = props;
  const dispatch = useDispatch();
  const permissionRef = useRef(null);
  const [loading, setLoading] = useState(false);
  const [contentLoading, setContentLoading] = useState(true);
  const [menuItems, setMenuItems] = useState<Array<any>>([]);
  const [isSystem, setIsSystem] = useState(false);

  const fetchBoard = async (funcCode: string) => {
    const roleCode = record.code;
    if (!roleCode) return;
    setContentLoading(true);
    const res: any = await dispatch(
      onGetPermissionsDetailByCode(roleCode, funcCode),
    );
    let values: Array<any> = res?.permission ? res?.permission?.values : [];
    values = values?.map((value: any) => ({
      ...value,
      code: value.code,
      value: value.code === 'areaLevel' ? value.value.code : value.value,
    }));
    const submitData: any = [];
    const isSystem = res?.role?.isSystem;
    // Chị Trang mong muốn disabled luôn nút hủy và lưu khi chức năng là của hệ thống
    setIsSystem(isSystem);
    handleChangeModalProps({ disabled: isSystem, cancelDisabled: isSystem });
    values?.map((value: any) => {
      let item: any = {
        ...value,
        code: value.code,
        value: value.value,
      };
      const subActionsValues: Array<any> = value?.subActions || [];
      if (subActionsValues?.length > 0) {
        const subActions: any = [];
        subActionsValues?.map((value: any) => {
          subActions.push({ ...value, code: value.code, value: value.value });
        });
        item = {
          ...item,
          subActions: subActions,
        };
      }
      submitData.push(item);
    });
    setSubmitDataDefault(submitData);
    setSubmitData(submitData);
    setFuncCode(funcCode);
    setContentLoading(false);
  };

  useEffect(() => {
    // Render left menu
    const fetchMenuItem = async () => {
      const searchParams = {
        page: 1,
        pageSize: 100,
      };
      setLoading(true);
      const res: any = await dispatch(onGetFunctionByCode(searchParams));
      const elements = res?.elements || [];
      const items: any[] = elements?.map((item: any) => ({
        key: item.code,
        label: item.name,
      }));
      setLoading(false);
      setMenuItems(items);
      const initCode = items[0]?.key ? items[0]?.key?.toString() : '';
      fetchBoard(initCode);
    };
    fetchMenuItem();
  }, [record, dispatch]);

  const handleMenuClick = async (e) => {
    const funcCode = e.key as string;
    fetchBoard(funcCode);

    // xử lý scroll tới phần tử tương ứng
    requestAnimationFrame(() => {
      if (permissionRef?.current) {
        permissionRef?.current.scrollIntoView({
          behavior: 'smooth',
          block: 'start',
          inline: 'center',
        });
      }
    });
  };

  return (
    <Row gutter={[0, 0]} className={styles.authen_menu}>
      <Col xs={24} md={9} className={styles.authen_menu_left}>
        <MenuSideBar
          record={record}
          menuItems={menuItems}
          selectedKey={funcCode}
          submitData={submitData}
          submitDataDefault={submitDataDefault}
          handleMenuClick={handleMenuClick}
          loading={loading}
        />
      </Col>
      <Col
        xs={24}
        md={15}
        className={styles.authen_menu_right}
        ref={permissionRef}
      >
        <PermissionContent
          isSystem={isSystem}
          loading={contentLoading}
          submitData={submitData}
          setSubmitData={setSubmitData}
        />
      </Col>
    </Row>
  );
};

export default DecentralizationOfFunctions;
