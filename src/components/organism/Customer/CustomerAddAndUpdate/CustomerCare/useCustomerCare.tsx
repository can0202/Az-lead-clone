import { AppState } from '@auth0/auth0-react';
import { FormInstance } from 'antd';
import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';

import { SPLIT_CHARACTER } from 'redux/actions/Customer';
import { pageSize } from 'shared/constants/AppConst';
import { EmployeeStatus } from 'shared/constants/AppStatus';
import { ActionType } from 'shared/constants/AppVariables';
import { LeftDepartment } from 'types/models/Employee';
import ArrayHelper from 'utils/ArrayHelper';
import { getOptionsByValues } from 'utils/ObjectHelper';

const useCustomerCare = (
  info: any,
  form: FormInstance,
  customerDetails: any,
  handleSetFormData: (dataItems: Array<{ key: string; value: any }>) => void,
) => {
  const { currentUser } = useSelector<AppState, AppState['auth']>(
    ({ auth }) => auth,
  );

  const [creator, setCreator] = useState<any>();
  const [staffInChargesSearchParams, setStaffInChargesSearchParams] = useState({
    page: 1,
    pageSize: pageSize.LOAD_MORE,
    status: [
      EmployeeStatus.ACTIVE,
      EmployeeStatus.ON_LEAVE,
      EmployeeStatus.MATERNITY_LEAVE,
      EmployeeStatus.SUSPENDED,
    ],
    leftDepartment: LeftDepartment.STILL_WORK,
    viewMode: true,
    isLoadMore: true,
    isAlphabet: true,
  });
  const [staffInChargesExtraSearchParams, setStaffInChargesExtraSearchParams] =
    useState({
      page: 1,
      pageSize: pageSize.LOAD_MORE,
      status: [
        EmployeeStatus.ACTIVE,
        EmployeeStatus.ON_LEAVE,
        EmployeeStatus.MATERNITY_LEAVE,
        EmployeeStatus.SUSPENDED,
      ],
      leftDepartment: LeftDepartment.STILL_WORK,
      viewMode: true,
      isLoadMore: true,
      isAlphabet: true,
    });
  const [checked, setChecked] = useState(false);
  const [initStaffInCharges, setInitStaffInCharges] = useState([]);
  const [initStaffInChargesExtra, setInitStaffInChargesExtra] = useState([]);
  const [specialStaffInChargesOptions, setSpecialStaffInChargesOptions] =
    useState([]);

  const handleSetInitValues = (
    fieldName: string,
    list: Array<any>,
    setOptions: (options: Array<any>) => void,
  ) => {
    const uniqueList = ArrayHelper.GetOptionsUniqueByKey(list, 'code');
    const options: Array<any> = getOptionsByValues(uniqueList);
    setOptions(options);
    form.setFieldsValue({ [fieldName]: options?.map((item) => item.value) });
  };

  useEffect(() => {
    const { type } = info;
    if (type === ActionType.ADD) {
      const value = `${currentUser?.code}${SPLIT_CHARACTER}${currentUser?.currentLoginWorkSpaces?.department?.code}${SPLIT_CHARACTER}${currentUser?.currentLoginWorkSpaces?.position?.code}`;
      const creator = currentUser
        ? [
            {
              ...currentUser,
              label: currentUser?.name,
              value: value,
              department: currentUser?.currentLoginWorkSpaces?.department,
              role: currentUser?.currentLoginWorkSpaces?.position,
            },
          ]
        : [];
      setCreator(creator.length > 0 ? creator[0] : null);
      setSpecialStaffInChargesOptions(creator);
    }
  }, [info]);

  useEffect(() => {
    if (customerDetails) {
      const createdBy = customerDetails?.createdBy;
      const staffInCharges: Array<any> = customerDetails?.staffInCharges || [];
      const specialStaffInCharges: Array<any> =
        customerDetails?.specialStaffInCharges || [];
      const specialStaffInChargesExtra =
        customerDetails?.specialStaffInChargesExtra || [];
      handleSetInitValues(
        'staffInCharges',
        staffInCharges,
        setInitStaffInCharges,
      );
      handleSetInitValues(
        'specialStaffInChargesExtra',
        specialStaffInChargesExtra,
        setInitStaffInChargesExtra,
      );
      form.setFieldsValue({
        checkbox: specialStaffInCharges?.length > 0,
        specialStaffInCharges:
          specialStaffInCharges?.length > 0
            ? specialStaffInCharges?.map((item) => item.code)
            : [],
      });
      setChecked(specialStaffInCharges?.length > 0);
      handleSetSpecialStaffsOptions(createdBy, staffInCharges);
    }
  }, [customerDetails]);

  const handleChangeCheckbox = (e) => {
    const checked = e.target.checked;
    setChecked(checked);
    form.setFieldsValue({ checkbox: checked });
    let newSpecialStaffInCharges: Array<string> = [];
    let newSpecialStaffInChargesExtra: Array<string> = [];
    if (checked) {
      const creatorValue = creator?.value;
      const { staffInCharges = [], specialStaffInChargesExtra = [] } =
        form.getFieldsValue();
      if (creatorValue) newSpecialStaffInCharges.push(creatorValue);
      newSpecialStaffInCharges = [
        ...newSpecialStaffInCharges,
        ...staffInCharges,
      ];
      newSpecialStaffInChargesExtra = specialStaffInChargesExtra;
      const uniqueStaffInCharges: Array<string> = [
        ...new Set(newSpecialStaffInCharges),
      ];
      newSpecialStaffInCharges = uniqueStaffInCharges;
      form.setFieldsValue({
        specialStaffInCharges: uniqueStaffInCharges,
      });
    }
    const data: any = [
      {
        key: 'specialStaffInCharges',
        value: newSpecialStaffInCharges,
      },
      {
        key: 'specialStaffInChargesExtra',
        value: newSpecialStaffInChargesExtra,
      },
    ];
    handleSetFormData(data);
  };

  const handleSetSpecialStaffsOptions = async (
    createdBy: any,
    staffInCharges: Array<any>,
  ) => {
    const creator = {
      ...createdBy,
      label: createdBy.name,
      value: createdBy.code,
    };
    setCreator(creator);
    const specialStaffInCharges: Array<any> = [...staffInCharges];
    const uniqueSpecialStaffInCharges: Array<any> =
      ArrayHelper.GetOptionsUniqueByKey(specialStaffInCharges, 'code');
    setSpecialStaffInChargesOptions(uniqueSpecialStaffInCharges);
  };

  const handleChangeStaffInCharges = (e, options: any) => {
    const creatorValue = creator?.value ?? '';
    const staffInCharges: Array<string> = [...e];
    if (creatorValue) staffInCharges.push(creatorValue);
    const uniqueStaffInCharges: Array<string> = [...new Set(staffInCharges)];
    form.setFieldsValue({
      specialStaffInCharges: uniqueStaffInCharges,
    });
    const newSpecialStaffOptions: Array<string> = [...options];
    if (creator) newSpecialStaffOptions.push(creator);

    const uniqueSpecialStaffOptions: Array<string> =
      ArrayHelper.GetOptionsUniqueByKey(newSpecialStaffOptions, 'value');
    setSpecialStaffInChargesOptions(uniqueSpecialStaffOptions);
    const data: any = [
      {
        key: 'specialStaffInCharges',
        value: uniqueStaffInCharges,
      },
    ];
    handleSetFormData(data);
  };

  return {
    checked,
    handleChangeCheckbox,
    handleChangeStaffInCharges,
    staffInChargesSearchParams,
    setStaffInChargesSearchParams,
    specialStaffInChargesOptions,
    staffInChargesExtraSearchParams,
    setStaffInChargesExtraSearchParams,
    initStaffInCharges,
    initStaffInChargesExtra,
  };
};
export default useCustomerCare;
