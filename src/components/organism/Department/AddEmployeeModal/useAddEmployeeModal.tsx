import { message } from 'antd';
import { useEffect, useState } from 'react';
import { useIntl } from 'react-intl';
import { useDispatch } from 'react-redux';

import { AppModalProps } from 'components/molecules/AppModalV3';
import { onGetCurrentUser } from 'redux/actions/Auth';
import { onAddEmployeeToDepartment } from 'redux/actions/Departments';

const useAddEmployeeModal = (
  info: any,
  setIsOpen: (isOpen: boolean) => void,
) => {
  const dispatch = useDispatch();
  const { messages } = useIntl();
  const [dataSource, setDataSource] = useState<Array<any>>([]);
  const [modalProps, setModalProps] = useState<AppModalProps>({
    title: messages['common.addEmployee'] as string,
    okText: messages['common.save'] as string,
    cancelText: messages['common.cancel'] as string,
  });

  useEffect(() => {
    const checkValidate = () => {
      if (!dataSource?.length) {
        handleChangeModalProps({ disabled: true });
        return;
      }
      const hasEmpty = dataSource.some(
        (item) => !item?.employee || !item?.position,
      );
      if (hasEmpty) {
        handleChangeModalProps({ disabled: true });
        return;
      }
      handleChangeModalProps({ disabled: false });
    };
    checkValidate();
  }, [dataSource]);

  const handleSubmit = async () => {
    handleChangeModalProps({ confirmLoading: true });
    const { record, action } = info;
    const departmentCode = record?.code;
    const employeeWorkSpaces: Array<any> = [];
    let check = true;
    dataSource?.map((item: any) => {
      if (!item?.employee?.value || !item?.position?.value) {
        check = false;
      }
      employeeWorkSpaces.push({
        employee: item?.employee
          ? {
              code: item?.employee?.value,
            }
          : null,
        position: item?.position
          ? {
              code: item?.position?.value,
            }
          : null,
      });
    });
    if (!check) {
      message.error('Vui lòng nhập đủ thông tin nhân sự và phòng ban!');
      return;
    }
    const payload = {
      departmentCode,
      employeeWorkSpaces,
    };
    const res: any = await dispatch(onAddEmployeeToDepartment(payload));
    if (res) {
      setIsOpen(false);
      setDataSource([]);
      action();
      dispatch(onGetCurrentUser()); // Sau này cần kiểm tra xem có phải chính nó không rồi mới gọi
    }
    handleChangeModalProps({ confirmLoading: false });
  };

  const handleClose = () => {
    setDataSource([]);
    setIsOpen(false);
  };

  const handleChangeModalProps = (props: AppModalProps) => {
    setModalProps((pre) => ({ ...pre, ...props }));
  };

  return {
    modalProps,
    dataSource,
    setDataSource,
    handleSubmit,
    handleClose,
  };
};

export default useAddEmployeeModal;
