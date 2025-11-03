import { AppState } from '@auth0/auth0-react';
import { Form } from 'antd';
import { ChangeEvent, useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import dayjs from 'dayjs';

import { dateTimeFormat, pageSize } from 'shared/constants/AppConst';
import { getSelectAllOptionsByValues } from 'utils/ObjectHelper';
import { SelectOptionProps } from 'types/object';
import { EmployeeStatus } from 'shared/constants/AppStatus';
import {
  onGetDistricts,
  onGetProvinces,
  onGetWards,
} from 'redux/actions/Categories';

const useCustomerFilter = (
  handleChangeSearchParams: (params: any, resetRecord?: boolean) => void,
) => {
  const { categories } = useSelector<AppState, AppState['category']>(
    ({ category }) => category,
  );
  const [form] = Form.useForm();
  const [openPop, setOpenPop] = useState(false);

  const [addressDisabled, setAddressDisabled] = useState({
    district: true,
    wards: true,
  });
  const [addressValues, setAddressValues] = useState<any>({
    province: '',
    district: '',
    wards: '',
  });
  const [addressOptions, setAddressOptions] = useState<any>({
    province: [],
    district: [],
    wards: [],
  });
  const [draftAddressOptions, setDraftAddressOptions] = useState<any>({
    province: [],
    district: [],
    wards: [],
  });
  const [stickyOptions, setStickyOptions] = useState<any>();

  const initLabelValues = {
    staffInCharges: false,
    province: false,
    tags: false,
  };
  const [lableDisabled, setLableDisabled] = useState(initLabelValues);
  const [isNotication, setIsNotication] = useState<boolean>(false);
  const initial = {
    searchText: '',
    customerGroup: [],
    customerSource: [],
    tags: [],
    staffInCharges: [],
    status: [],
    fromBirthDay: '',
    toBirthDay: '',
    fromDateOfBirth: '',
    toDateOfBirth: '',
    createdBy: [],
    stickies: [],
    province: null,
    district: null,
    wards: null,
  };
  const [defaultValues, setDefaultValues] = useState<any>(initial);
  const [currInitialValues, setCurrInitialValues] = useState<{
    searchText: string;
    customerGroup: string[];
    customerSource: string[];
    tags: string[] | number;
    staffInCharges: string[] | number;
    status: string[];
    fromBirthDay: string;
    toBirthDay: string;
    fromDateOfBirth: string;
    toDateOfBirth: string;
    createdBy: string[];
    stickies: string[];
    province: string[] | number;
    district: string;
    wards: string;
  }>(initial);

  const [staffInChargesSearchParams, setStaffInChargesSearchParams] = useState({
    page: 1,
    pageSize: pageSize.LOAD_MORE,
    status: [
      EmployeeStatus.ACTIVE,
      EmployeeStatus.ON_LEAVE,
      EmployeeStatus.MATERNITY_LEAVE,
      EmployeeStatus.SUSPENDED,
      EmployeeStatus.RETIREMENT,
      EmployeeStatus.QUIT,
    ],
    isLoadMore: true,
    isAlphabet: true,
    viewMode: true,
    includeNoneItem: true,
  });

  const [createBySearchParams, setCreateBySearchParams] = useState({
    page: 1,
    pageSize: pageSize.LOAD_MORE,
    isLoadMore: true,
    isAlphabet: true,
    viewMode: true,
    status: [
      EmployeeStatus.ACTIVE,
      EmployeeStatus.ON_LEAVE,
      EmployeeStatus.MATERNITY_LEAVE,
      EmployeeStatus.SUSPENDED,
      EmployeeStatus.RETIREMENT,
      EmployeeStatus.QUIT,
    ],
    includeNoneItem: true,
  });

  const [tagsSearchParams, setTagsSearchParams] = useState({
    page: 1,
    pageSize: pageSize.LOAD_MORE,
    isLoadMore: true,
    isAlphabet: true,
    viewMode: true,
    includeNoneItem: true,
  });

  const [customerResourcesOptions, setCustomerResourcesOptions] = useState<
    Array<any>
  >([]);
  const [customerGroupOptions, setCustomerGroupOptions] = useState<Array<any>>(
    [],
  );
  const [customerStatusOptions, setCustomerStatusOptions] = useState<
    Array<any>
  >([]);

  useEffect(() => {
    if (categories) {
      const customerResourcesOptions: Array<SelectOptionProps> =
        getSelectAllOptionsByValues(
          categories?.customerSourceShopCat || [],
          true,
        );
      setCustomerResourcesOptions(customerResourcesOptions);

      const customerGroupOptions: Array<SelectOptionProps> =
        getSelectAllOptionsByValues(
          categories?.customerGroupShopCat || [],
          true,
        );
      setCustomerGroupOptions(customerGroupOptions);

      const customerStatusShopCat: Array<SelectOptionProps> =
        getSelectAllOptionsByValues(categories?.customerStatusShopCat || []);
      setCustomerStatusOptions(customerStatusShopCat);

      const sticksOptions: Array<SelectOptionProps> =
        getSelectAllOptionsByValues(categories?.stickyStatusShopCat || []);
      setStickyOptions(sticksOptions);
    }
  }, [categories]);

  useEffect(() => {
    if (openPop) {
      const { fromBirthDay, toBirthDay, fromDateOfBirth, toDateOfBirth } =
        currInitialValues;
      const dynamicFields = ['createdBy', 'staffInCharges', 'tags'];
      const initialValues = dynamicFields.reduce(
        (values, field) => {
          values[field] =
            currInitialValues?.[field] == -1
              ? []
              : (currInitialValues?.[field] || []).map((item: any) =>
                  item?.value?.toString(),
                );
          return values;
        },
        {
          searchText: currInitialValues?.searchText,
          customerGroup: currInitialValues?.customerGroup,
          customerSource: currInitialValues?.customerSource,
          status: currInitialValues?.status,
          stickies: currInitialValues?.stickies,
          fromBirthDayTime:
            fromBirthDay && toBirthDay
              ? [
                  dayjs(fromBirthDay, dateTimeFormat[3]),
                  dayjs(toBirthDay, dateTimeFormat[3]),
                ]
              : undefined,
          dateOfBirthTime:
            fromDateOfBirth && toDateOfBirth
              ? [
                  dayjs(fromDateOfBirth, dateTimeFormat[0]),
                  dayjs(toDateOfBirth, dateTimeFormat[0]),
                ]
              : undefined,
          province:
            currInitialValues?.province == -1
              ? []
              : currInitialValues?.province,
          district: currInitialValues?.district,
          wards: currInitialValues?.wards,
        },
      );
      form.setFieldsValue(initialValues);
      setDefaultValues({
        ...currInitialValues,
      });
      setDraftAddressOptions((prev) => ({
        ...prev,
        district: addressOptions?.district || [],
        wards: addressOptions?.wards || [],
      }));
      setLableDisabled({
        province: currInitialValues?.province == -1,
        staffInCharges: currInitialValues?.staffInCharges == -1,
        tags: currInitialValues?.tags == -1,
      });
      setAddressDisabled({
        district:
          !currInitialValues?.province || currInitialValues?.province == -1
            ? true
            : false,
        wards:
          !currInitialValues?.district || currInitialValues?.district == '-1'
            ? true
            : false,
      });
    }
  }, [openPop]);

  useEffect(() => {
    const fetchProvince = async () => {
      const res = (await onGetProvinces()) || [];
      const provinceOptions = [{ label: 'Chưa cập nhật', value: '-1' }];
      res?.map((item: any) => {
        provinceOptions.push({
          label: item.name,
          value: item.code,
        });
      });
      setDraftAddressOptions((prev) => ({
        ...prev,
        province: provinceOptions,
      }));
    };
    fetchProvince();
  }, []);

  useEffect(() => {
    const isEmpty = Object.values(currInitialValues).every(
      (value: any) =>
        value === undefined || value === null || value?.length === 0,
    );
    setIsNotication(!isEmpty);
  }, [currInitialValues]);

  const handleSearch = (e) => {
    const values = form.getFieldsValue([
      'searchText',
      'staffInCharges',
      'status',
      'customerGroup',
      'customerSource',
      'tags',
      'province',
      'district',
      'wards',
      'fromBirthDayTime',
      'dateOfBirthTime',
      'createdBy',
      'stickies',
    ]);
    setCurrInitialValues({
      ...defaultValues,
      searchText: values.searchText,
      customerGroup: values.customerGroup || [],
      customerSource: values.customerSource || [],
      status: values.status || [],
      stickies: values.stickies || [],
      fromBirthDay:
        values.fromBirthDayTime && values.fromBirthDayTime[0]
          ? values.fromBirthDayTime[0].format(dateTimeFormat[3])
          : undefined,
      toBirthDay:
        values.fromBirthDayTime && values.fromBirthDayTime[1]
          ? values.fromBirthDayTime[1].format(dateTimeFormat[3])
          : undefined,
      fromDateOfBirth:
        values.dateOfBirthTime && values.dateOfBirthTime[0]
          ? values.dateOfBirthTime[0].format(dateTimeFormat[0])
          : undefined,
      toDateOfBirth:
        values.dateOfBirthTime && values.dateOfBirthTime[1]
          ? values.dateOfBirthTime[1].format(dateTimeFormat[0])
          : undefined,
      district: values.district,
      wards: values.wards,
    });
    handleChangeSearchParams({
      ...values,
      page: 1,
      staffInCharges: lableDisabled.staffInCharges ? -1 : values.staffInCharges,
      province: lableDisabled.province ? -1 : values.province,
      tags: lableDisabled.tags ? -1 : values.tags,
      fromBirthDay:
        values.fromBirthDayTime && values.fromBirthDayTime[0]
          ? values.fromBirthDayTime[0].format(dateTimeFormat[3])
          : undefined,
      toBirthDay:
        values.fromBirthDayTime && values.fromBirthDayTime[1]
          ? values.fromBirthDayTime[1].format(dateTimeFormat[3])
          : undefined,
      fromDateOfBirth:
        values.dateOfBirthTime && values.dateOfBirthTime[0]
          ? values.dateOfBirthTime[0].format(dateTimeFormat[0])
          : undefined,
      toDateOfBirth:
        values.dateOfBirthTime && values.dateOfBirthTime[1]
          ? values.dateOfBirthTime[1].format(dateTimeFormat[0])
          : undefined,
    });
    setAddressOptions(draftAddressOptions);
    setOpenPop(false);
  };

  const handleConfirmPop = (e: any) => {
    handleSearch(e);
    setOpenPop(false);
  };

  const handleCancelPop = () => {
    setDefaultValues(initial);
    setAddressDisabled((prev) => ({ ...prev, district: true, wards: true }));
    setDraftAddressOptions((prev) => ({ ...prev, district: [], wards: [] }));
    setLableDisabled(initLabelValues);
    form.resetFields();
  };

  const handleChangeSelect = (e: any, option: any, fieldName: string) => {
    setDefaultValues((pre) => ({
      ...pre,
      [fieldName]: option,
    }));
  };

  const fetchDistricts = async (provinceId: string) => {
    if (!provinceId) return;
    const res = (await onGetDistricts(provinceId)) || [];
    const districtOptions = [{ label: 'Chưa cập nhật', value: '-1' }];
    res?.map((item: any) => {
      districtOptions.push({
        label: item.name,
        value: item.code,
      });
    });
    setDraftAddressOptions((prev) => ({
      ...prev,
      district: districtOptions,
      wards: [],
    }));
  };

  const handleChangeProvince = (
    e: ChangeEvent<HTMLSelectElement>,
    option?: any,
  ): void => {
    if (!option || option?.value === '-1') {
      setAddressDisabled((prev) => ({ ...prev, district: true, wards: true }));
      setDraftAddressOptions((prev) => ({ ...prev, district: [], wards: [] }));
      setAddressValues((prev) => ({
        ...prev,
        province: [],
        district: [],
        wards: [],
      }));
      setDefaultValues((pre) => ({
        ...pre,
        province: [],
        district: [],
        wards: [],
      }));
      form.setFieldsValue({
        district: null,
        wards: null,
      });

      return;
    }
    const provineId: string = option?.value;
    form?.setFieldsValue({
      district: null,
      wards: null,
    });

    setAddressValues((prev) => ({ ...prev, province: provineId }));
    setAddressDisabled((prev) => ({ ...prev, district: false, wards: true }));
    setDefaultValues((pre) => ({ ...pre, province: provineId }));
    fetchDistricts(provineId);
  };

  const fetchWards = async (provinceId: string, districtId: string) => {
    if (!provinceId || !districtId) return;
    const res: any = (await onGetWards(districtId, provinceId)) || [];
    const wardOptions = [{ label: 'Chưa cập nhật', value: '-1' }];
    res?.map((item: any) => {
      wardOptions.push({
        label: item.name,
        value: item.code,
      });
    });
    setDraftAddressOptions((prev) => ({ ...prev, wards: wardOptions }));
    setAddressDisabled((prev) => ({ ...prev, wards: false }));
  };

  const handleChangeDistrict = (
    e: ChangeEvent<HTMLSelectElement>,
    option?: any,
  ): void => {
    form?.setFieldsValue({
      wards: null,
    });
    if (!option || option?.value === '-1') {
      setAddressDisabled((prev) => ({ ...prev, wards: true }));
      setDraftAddressOptions((prev) => ({ ...prev, wards: [] }));
      setAddressValues((prev) => ({ ...prev, district: [], wards: [] }));
      setDefaultValues((pre) => ({ ...pre, district: [], wards: [] }));
      return;
    }
    const districtId: string = option?.value;

    fetchWards(addressValues?.province, districtId);
  };

  const handleChangeLabelCheckbox = (e: any, fieldName: string) => {
    if (e.target.checked) {
      form.setFieldsValue({ [fieldName]: [] });
    }
    setDefaultValues((pre) => ({
      ...pre,
      [fieldName]: e.target.checked ? -1 : [],
    }));
    setLableDisabled((pre) => ({
      ...pre,
      [fieldName]: e.target.checked,
    }));
    if (fieldName === 'province') {
      setAddressDisabled((prev) => ({ ...prev, district: true, wards: true }));
      setDraftAddressOptions((prev) => ({ ...prev, district: [], wards: [] }));
      setAddressValues((prev) => ({
        ...prev,
        province: [],
        district: [],
        wards: [],
      }));
      setDefaultValues((pre) => ({
        ...pre,
        district: [],
        wards: [],
      }));
      form.setFieldsValue({
        district: null,
        wards: null,
      });
    }
  };

  return {
    form,
    defaultValues,
    currInitialValues,
    openPop,
    setOpenPop,
    handleConfirmPop,
    handleCancelPop,
    handleChangeSelect,

    stickyOptions,
    customerGroupOptions,
    customerStatusOptions,
    customerResourcesOptions,

    staffInChargesSearchParams,
    createBySearchParams,
    tagsSearchParams,

    isNotication,
    draftAddressOptions,
    addressDisabled,
    handleChangeProvince,
    handleChangeDistrict,

    lableDisabled,
    handleChangeLabelCheckbox,
  };
};
export default useCustomerFilter;
