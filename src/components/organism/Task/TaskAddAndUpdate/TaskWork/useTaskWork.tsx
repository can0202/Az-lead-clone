import { AppState } from '@auth0/auth0-react';
import { FormInstance } from 'antd';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { useSelector } from 'react-redux';

import { SPLIT_CHARACTER } from 'redux/actions/Customer';
import { pageSize } from 'shared/constants/AppConst';
import { EmployeeStatus } from 'shared/constants/AppStatus';
import { ActionType } from 'shared/constants/AppVariables';
import { LeftDepartment } from 'types/models/Employee';
import ArrayHelper from 'utils/ArrayHelper';

const useTaskWork = (
  editable: boolean,
  form: FormInstance,
  info: any,
  projectCode: string,
  taskDetail: any,
  setIsChecked: (isChecked: boolean) => void,
) => {
  const { currentUser } = useSelector<AppState, AppState['auth']>(
    ({ auth }) => auth,
  );
  const [creator, setCreator] = useState<any>();
  const [disabled, setDisabled] = useState<boolean>(true);
  const [reporterSearchParams, setReporterSearchParams] = useState(null);
  const [assigneesSearchParams, setAssigneesSearchParams] = useState(null);

  const specialStaffInChargesExtraSearchParams = useMemo(() => {
    return {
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
    };
  }, []);

  const [initReporters, setInitReporters] = useState<Array<any>>([]);
  const [initAssignees, setInitAssignees] = useState<Array<any>>([]);
  const [initSpecialStaffs, setInitSpecialStaffs] = useState<Array<any>>([]);
  const [initSpecialStaffsExtra, setInitSpecialStaffsExtra] = useState<
    Array<any>
  >([]);
  const [assignees, setAssignees] = useState<Array<any>>([]);
  const [reporters, setReporters] = useState<Array<any>>([]);
  const [specialStaffInChargesOptions, setSpecialStaffInChargesOptions] =
    useState([]);

  const handleChangeAssignees = async (e: any, options: Array<any>) => {
    let staffInCharges: Array<string> = [];
    const newSpecialStaffOptions: Array<string> = [...options, ...reporters];
    if (creator) {
      staffInCharges.push(creator.value);
      newSpecialStaffOptions.push(creator);
    }

    staffInCharges = [...staffInCharges, ...e];
    const uniqueStaffInCharges: Array<string> = [...new Set(staffInCharges)];
    form.setFieldsValue({
      specialStaffInCharges: uniqueStaffInCharges,
    });
    const uniqueSpecialStaffOptions: Array<string> =
      ArrayHelper.GetOptionsUniqueByKey(newSpecialStaffOptions, 'code');
    setAssignees(options);
    setInitSpecialStaffs(uniqueSpecialStaffOptions);

    setSpecialStaffInChargesOptions(uniqueSpecialStaffOptions);
  };

  const handleChangeReporters = async (e: any, options: Array<any>) => {
    let staffInCharges: Array<string> = [];
    const newSpecialStaffOptions: Array<string> = [...options, ...assignees];
    if (creator) {
      staffInCharges.push(creator.value);
      newSpecialStaffOptions.push(creator);
    }
    staffInCharges = [...staffInCharges, ...e];
    const uniqueStaffInCharges: Array<string> = [...new Set(staffInCharges)];
    form.setFieldsValue({
      specialStaffInCharges: uniqueStaffInCharges,
    });
    const uniqueSpecialStaffOptions: Array<string> =
      ArrayHelper.GetOptionsUniqueByKey(newSpecialStaffOptions, 'code');

    setInitSpecialStaffs(uniqueSpecialStaffOptions);
    setReporters(options);
    setSpecialStaffInChargesOptions(uniqueSpecialStaffOptions);
  };

  const handleChangeCheckbox = (e: any) => {
    const checked = e.target.checked;
    form.setFieldsValue({ checkbox: checked });
    setIsChecked(checked);
    if (checked) {
      const creatorValue = creator?.value;
      const { assignees = [], reporters = [] } = form.getFieldsValue();
      let staffInCharges: Array<string> = [];
      if (creatorValue) staffInCharges.push(creatorValue);
      staffInCharges = [...staffInCharges, ...assignees, ...reporters];
      const uniqueStaffInCharges: Array<string> = [...new Set(staffInCharges)];
      form.setFieldsValue({
        specialStaffInCharges: uniqueStaffInCharges,
      });
    }
  };

  useEffect(() => {
    setDisabled(projectCode ? false : true);
  }, [projectCode]);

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
              position: currentUser?.currentLoginWorkSpaces?.position,
            },
          ]
        : [];
      setCreator(creator.length > 0 ? creator[0] : null);
      setInitSpecialStaffs(creator);

      handleSetSpecialStaffsOptions(creator[0], [], []);
    }
  }, [info]);

  const handleSetInitValues = useCallback(
    (
      fieldName: string,
      list: Array<any>,
      setOptions: (options: Array<any>) => void,
    ) => {
      const options: Array<any> = [];
      const values: Array<any> = [];
      const uniqueList = ArrayHelper.GetOptionsUniqueByKey(list, 'code');
      uniqueList.map((item) => {
        options.push({ ...item, label: item.name, value: item.code });
        values.push(item.code);
      });
      setOptions(options);
      form.setFieldsValue({ [fieldName]: values });
    },
    [form],
  );

  const handleSetSpecialStaffsOptions = useCallback(
    async (createdBy: any, reporters: Array<any>, assignees: Array<any>) => {
      const creator = {
        ...createdBy,
        label: createdBy.name,
        value: createdBy.code,
      };
      setCreator(creator);
      const specialStaffInCharges: Array<any> = [...reporters, ...assignees];
      if (creator) specialStaffInCharges.push(creator);
      const uniqueSpecialStaffInCharges: Array<any> =
        ArrayHelper.GetOptionsUniqueByKey(specialStaffInCharges, 'code');
      const options: Array<any> = [];
      uniqueSpecialStaffInCharges.map((item) => {
        options.push({ label: item.name, value: item.code });
      });

      setInitSpecialStaffs(options);
      setAssignees(assignees);
      setReporters(reporters);
      setSpecialStaffInChargesOptions(uniqueSpecialStaffInCharges);
    },
    [form],
  );

  useEffect(() => {
    if (taskDetail) {
      const createdBy = taskDetail?.createdBy;
      const reporters: Array<any> = taskDetail?.reporters ?? [];
      const assignees: Array<any> = taskDetail?.assignees ?? [];
      const specialStaffInCharges: Array<any> =
        taskDetail?.specialStaffInCharges || [];
      const specialStaffInChargesExtra: Array<any> =
        taskDetail?.specialStaffInChargesExtra || [];
      handleSetInitValues('reporters', reporters, setInitReporters);
      handleSetInitValues('assignees', assignees, setInitAssignees);
      handleSetInitValues(
        'specialStaffInChargesExtra',
        specialStaffInChargesExtra,
        setInitSpecialStaffsExtra,
      );
      setIsChecked(specialStaffInCharges?.length > 0);
      handleSetSpecialStaffsOptions(createdBy, reporters, assignees);
      form.setFieldsValue({
        checkbox: specialStaffInCharges?.length > 0,
        specialStaffInCharges: specialStaffInCharges.map((item) => item.code),
      });
    }
  }, [taskDetail]);

  useEffect(() => {
    if (projectCode) {
      setAssigneesSearchParams({
        page: 1,
        pageSize: pageSize.LOAD_MORE,
        projectCode: projectCode,
        taskEmployeeType: 2,
        leftDepartment: LeftDepartment.STILL_WORK,
        isLoadMore: true,
        isAlphabet: true,
        viewMode: true,
      });
      setReporterSearchParams({
        page: 1,
        pageSize: pageSize.LOAD_MORE,
        projectCode: projectCode,
        taskEmployeeType: 1,
        leftDepartment: LeftDepartment.STILL_WORK,
        isLoadMore: true,
        isAlphabet: true,
        viewMode: true,
      });
    }
  }, [projectCode]);

  return {
    reporterSearchParams,
    assigneesSearchParams,
    disabled,
    handleChangeAssignees,
    handleChangeReporters,
    handleChangeCheckbox,

    specialStaffInChargesExtraSearchParams,

    initReporters,
    initAssignees,
    initSpecialStaffs,
    initSpecialStaffsExtra,
    specialStaffInChargesOptions,
  };
};
export default useTaskWork;
