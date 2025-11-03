import { useCallback, useEffect, useState } from 'react';
import { useIntl } from 'react-intl';
import { useDispatch } from 'react-redux';

import { AppModalProps } from 'components/molecules/AppModalV3';
import { onSubmitCustomerMerges } from 'redux/actions/Customer';

const useMergeCustomer = (
  isOpen: boolean,
  setIsOpen: (isOpen: boolean) => void,
  handleChangeSearchParams: (isRefresh: any) => void,
) => {
  const dispatch = useDispatch();
  const [current, setCurrent] = useState(0);
  const [customerCode, setCustomerCode] = useState<Array<any>>([]);
  const [dataSource, setDataSource] = useState<Array<any>>([]);
  const [tblLabels, setTblLabels] = useState<Array<any>>([]);
  const [tblEntries, setTblEntries] = useState<Array<any>>([]);
  const [propertyCodeConditions, setPropertyCodeConditions] = useState([]);
  const [selectedRows, setSelectedRows] = useState([]);
  const { messages } = useIntl();
  const items = [
    {
      title: 'Chọn điều kiện',
    },
    {
      title: 'Chọn bộ dữ liệu gộp',
    },
    {
      title: 'Chọn dữ liệu gộp',
    },
    {
      title: 'Hoàn thành',
    },
  ];
  const [modalInfo, setModalInfo] = useState<AppModalProps>({
    title: messages['common.mergeData'] as string,
    children: <></>,
    okText: messages['common.continue'] as string,
    cancelText: messages['common.cancel'] as string,
    width: 1440,
    confirmLoading: false,
    onClosable: () => {
      setIsOpen(false);
      handleChangeSearchParams({ page: 1 });
    },
    disabled: false,
  });

  useEffect(() => {
    switch (current) {
      case 0: {
        setModalInfo({
          title: messages['common.mergeData'] as string,
          okText: messages['common.continue'] as string,
          cancelText: messages['common.cancel'] as string,
          width: 1440,
          onClosable: () => {
            setIsOpen(false);
          },
          disabled: false,
        });
        break;
      }
      case 3: {
        setModalInfo({
          title: messages['common.mergeData'] as string,
          okText: messages['common.finish'] as string,
          cancelText: messages['common.back'] as string,
          width: 1440,
          confirmLoading: false,
          onClosable: () => {
            setIsOpen(false);
          },
          disabled: false,
        });
        break;
      }
      default: {
        setModalInfo({
          title: messages['common.mergeData'] as string,
          okText: messages['common.continue'] as string,
          cancelText: messages['common.back'] as string,
          width: 1440,
          onClosable: () => {
            setIsOpen(false);
          },
          disabled: false,
        });
        break;
      }
    }
  }, [current]);

  const handleSubmit = async () => {
    if (current === 3) {
      let customerCode: Array<any> = [];
      const customerCodes = selectedRows?.map((item: any) => item?.code);
      let propertyCustomers: any = {};
      dataSource?.map((rows: any, index: number) => {
        const selectedCodes: Array<any> = [];
        for (let i = 0; i < customerCodes?.length; i++) {
          if (rows[i]?.checked) {
            selectedCodes.push(customerCodes[i]);
          }
        }
        if (index === 0) {
          customerCode = selectedCodes;
          return;
        }
        propertyCustomers = {
          ...propertyCustomers,
          [rows.propertyCode]: selectedCodes,
        };
      });
      const reqParams = {
        customerCode:
          customerCode && customerCode.length ? customerCode[0] : '',
        customerCodes: customerCodes,
        propertyCustomers,
      };
      const res: any = await dispatch(onSubmitCustomerMerges(reqParams));
      if (res) {
        setIsOpen(false);
        handleRemoveState();
        handleChangeSearchParams({ page: 1 });
      }
      return;
    }
    setCurrent(current + 1);
  };
  const handleClose = () => {
    if (current === 0) {
      setIsOpen(false);
      handleRemoveState();
      return;
    }
    setCurrent(current - 1);
  };

  const handleRemoveState = () => {
    setCurrent(0);
    setCustomerCode([]);
    setDataSource([]);
    setTblLabels([]);
    setTblEntries([]);
    setPropertyCodeConditions([]);
    setSelectedRows([]);
  };

  const handleChangeModalInfo = (info: AppModalProps) => {
    setModalInfo((pre) => {
      return {
        ...pre,
        ...info,
      };
    });
  };

  const handleCheckValidateForm = () => {
    switch (current) {
      case 0: {
        if (!propertyCodeConditions || propertyCodeConditions.length === 0)
          return false;
        return true;
      }
      case 1: {
        if (!customerCode || customerCode.length === 0) return false;
        return true;
      }
      case 2: {
        // if (!tblEntries || tblEntries.length < 2) return false;
        if (!selectedRows || selectedRows.length < 2) return false;
        return true;
      }
      case 3: {
        return true;
      }
      default: {
        return true;
      }
    }
  };

  useEffect(() => {
    const checkValidateForm = handleCheckValidateForm();
    handleChangeModalInfo({
      disabled: !checkValidateForm,
    });
  }, [
    current,
    propertyCodeConditions,
    customerCode,
    tblEntries,
    dataSource,
    selectedRows,
  ]);

  const handleChangePropertyCodeConditions = useCallback(
    (value: Array<any>) => {
      setPropertyCodeConditions(value);
    },
    [],
  );

  const handleChangeCustomerCode = useCallback((value: Array<any>) => {
    setCustomerCode(value);
  }, []);

  return {
    items,
    current,
    modalInfo,
    handleSubmit,
    handleClose,
    propertyCodeConditions,
    handleChangePropertyCodeConditions,
    customerCode,
    setCustomerCode,
    tblLabels,
    setTblLabels,
    tblEntries,
    setTblEntries,
    dataSource,
    setDataSource,
    selectedRows,
    setSelectedRows,
    handleRemoveState,
    handleChangeCustomerCode,
  };
};
export default useMergeCustomer;
