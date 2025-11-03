import { AppState } from '@auth0/auth0-react';
import { Form } from 'antd';
import dayjs from 'dayjs';
import { useCallback, useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import { TYPE_COMPONENT } from 'components/molecules/RenderAtormsFilter';
import { onGetFormDetail } from 'redux/actions/Form';
import { dateTimeFormat, pageSize } from 'shared/constants/AppConst';
import { EmployeeStatus } from 'shared/constants/AppStatus';
import ObjectHelper, { getSelectAllOptionsByValues } from 'utils/ObjectHelper';
import ArrayHelper from 'utils/ArrayHelper';

export const LOCAL_STORAGE_OPTIONS = 'product_advance_filter_options';
export const LOCAL_STORAGE_SELECTED_ITEMS =
  'product_advance_filter_selected_items';

const useCartFilter = (handleChangeSearchParams: (params: any) => void) => {
  const [form] = Form.useForm();
  const dispatch = useDispatch();
  const { categories } = useSelector<AppState, AppState['category']>(
    ({ category }) => category,
  );
  const [openPop, setOpenPop] = useState(false);

  const [advanceForm] = Form.useForm();
  const [advanceOptions, setAdvanceOptions] = useState<any[]>([]);
  const [selectedItems, setSelectedItems] = useState<any[]>([]);
  const [disabledAdvanceForm, setDisabledAdvanceForm] = useState(false);

  const [warehouseSearchParams, setWarehouseSearchParams] = useState({
    page: 1,
    pageSize: pageSize.LOAD_MORE,
    isLoadMore: true,
    viewMode: true,
    isAlphabet: true,
  });

  const [formSearchParams, setFormSearchParams] = useState({
    page: 1,
    pageSize: pageSize.LOAD_MORE,
    searchText: '',
    isLoadMore: true,
    isAlphabet: true,
  });
  const [createBySearchParams, setCreateBySearchParams] = useState({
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
  });

  const [isNotication, setIsNotication] = useState<boolean>(false);
  const initial: {
    searchText: string;
    inventoryWarehouseCode: string[] | number;
    formCodes?: string;
    approveStatus?: string[];
    createdBy: string[];
  } = {
    searchText: '',
    inventoryWarehouseCode: [],
    formCodes: '',
    approveStatus: [],
    createdBy: [],
  };

  const [defaultValues, setDefaultValues] = useState(initial);
  const [currInitialValues, setCurrInitialValues] = useState<any>(initial);
  const [statusOptions, setStatusOptions] = useState<
    { label: string; value: string }[]
  >([]);

  const fetchAdvanceOptions = useCallback(
    async (formCode: string) => {
      const res: any = await dispatch(onGetFormDetail(formCode, false, true));
      setAdvanceOptions(
        res?.configProperties?.map((item: any) => ({
          ...item,
          label: item.name,
          value: item.code,
        })) || [],
      );
    },
    [dispatch],
  );

  const loadFromLocalStorage = useCallback(() => {
    const storedData = localStorage.getItem(LOCAL_STORAGE_SELECTED_ITEMS);
    if (!storedData) return;

    const { selectedItems: savedItems, formValues } = JSON.parse(storedData);
    const restoredValues = Object.entries(formValues).reduce(
      (acc, [key, value]) => {
        if (Array.isArray(value) && value.length === 2) {
          acc[key] = dayjs(value[0], dateTimeFormat[0], true).isValid()
            ? [
                dayjs(value[0], dateTimeFormat[0]),
                dayjs(value[1], dateTimeFormat[0]),
              ]
            : value;
        } else {
          acc[key] = value ? value : undefined;
        }
        return acc;
      },
      {} as Record<string, any>,
    );

    advanceForm.setFieldsValue({
      selectedItems: savedItems,
      ...restoredValues,
    });
    setSelectedItems(
      advanceOptions.filter((item) => savedItems.includes(item.value)),
    );
  }, [advanceForm, advanceOptions]);

  useEffect(() => {
    if (openPop) {
      const dynamicFields = ['inventoryWarehouseCode', 'createdBy'];
      const { fromDate, toDate } = currInitialValues;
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
          createdDate:
            fromDate && toDate
              ? [
                  dayjs(fromDate, dateTimeFormat[0]),
                  dayjs(toDate, dateTimeFormat[0]),
                ]
              : undefined,
          approveStatus: currInitialValues?.approveStatus,
          formCodes: currInitialValues?.formCodes || undefined,
        },
      );
      form.setFieldsValue(initialValues);
      setDefaultValues(currInitialValues);

      if (currInitialValues.formCodes) {
        fetchAdvanceOptions(currInitialValues.formCodes);
      }
      setDisabledAdvanceForm(!currInitialValues.formCodes);
    }
  }, [openPop, fetchAdvanceOptions]);

  useEffect(() => {
    if (advanceOptions.length > 0) loadFromLocalStorage();
  }, [advanceOptions, loadFromLocalStorage]);

  useEffect(() => {
    const isEmpty = ObjectHelper.isEmpty(currInitialValues);
    setIsNotication(!isEmpty);
  }, [currInitialValues]);

  useEffect(() => {
    if (categories) {
      const options: Array<{ label: string; value: string }> =
        getSelectAllOptionsByValues(
          categories.inventoryApproveStatusShopCat || [],
        );
      setStatusOptions(options);
    }
  }, [categories]);

  const saveToLocalStorage = useCallback(
    (values: Record<string, any>) => {
      localStorage.setItem(
        LOCAL_STORAGE_SELECTED_ITEMS,
        JSON.stringify({
          selectedItems: selectedItems.map((item) => item.value),
          formValues: values,
        }),
      );
    },
    [selectedItems],
  );

  const getFormData = async (): Promise<Record<string, any>> => {
    try {
      const values = await advanceForm.validateFields();
      const formData = selectedItems.reduce(
        (acc, item) => {
          const value = values[item.value];
          const type = item?.configDataType?.id;
          acc[item.value] =
            type === TYPE_COMPONENT.DATE && value
              ? [
                  value[0].format(dateTimeFormat[0]),
                  value[1].format(dateTimeFormat[0]),
                ]
              : value || '';
          return acc;
        },
        {} as Record<string, any>,
      );

      saveToLocalStorage(formData);
      return formData;
    } catch (error) {
      console.error('Validation Failed:', error);
      throw error;
    }
  };
  const handleSearch = async (e: any) => {
    const values = form.getFieldsValue();
    const advanceData = await getFormData();
    setCurrInitialValues({
      ...defaultValues,
      searchText: values.searchText,
      fromDate:
        values.createdDate && values.createdDate[0]
          ? values.createdDate[0].format(dateTimeFormat[0])
          : undefined,
      toDate:
        values.createdDate && values.createdDate[1]
          ? values.createdDate[1].format(dateTimeFormat[0])
          : undefined,
      approveStatus: values.approveStatus,
      formCodes: values.formCodes,
    });
    handleChangeSearchParams({
      ...values,
      page: 1,
      fromDate:
        values.createdDate && values.createdDate[0]
          ? values.createdDate[0].format(dateTimeFormat[0])
          : undefined,
      toDate:
        values.createdDate && values.createdDate[1]
          ? values.createdDate[1].format(dateTimeFormat[0])
          : undefined,
      dynamicQuery: {
        ...ArrayHelper.ConvertArrayToString(advanceData),
      },
    });
  };
  const handleConfirmPop = (e: any) => {
    handleSearch(e);
    setOpenPop(false);
  };

  const handleCancelPop = () => {
    form.resetFields();
    setDefaultValues(initial);
    // setOpenPop(true);
  };
  const handleChangeSelect = (e: any, option: any, fieldName: string) => {
    setDefaultValues((pre) => ({
      ...pre,
      [fieldName]: option,
    }));
  };

  const handleChangeForm = (e: any) => {
    advanceForm.resetFields();
    setSelectedItems([]);
    setAdvanceOptions([]);
    form.setFieldsValue({ selectedItems: [] });
    setDisabledAdvanceForm(!e);
    fetchAdvanceOptions(e);
  };

  const handleClearAdvanceForm = () => {
    advanceForm.resetFields();
    setSelectedItems([]);
  };

  useEffect(() => {
    const handleBeforeUnload = () => {
      localStorage.removeItem(LOCAL_STORAGE_SELECTED_ITEMS);
      localStorage.removeItem(LOCAL_STORAGE_OPTIONS);
    };
    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => window.removeEventListener('beforeunload', handleBeforeUnload);
  }, []);

  return {
    form,
    defaultValues,
    openPop,
    setOpenPop,
    handleConfirmPop,
    handleCancelPop,
    statusOptions,
    formSearchParams,
    warehouseSearchParams,
    createBySearchParams,
    handleChangeSelect,
    isNotication,

    advanceForm,
    advanceOptions,
    selectedItems,
    disabledAdvanceForm,
    setSelectedItems,
    handleChangeForm,
    handleClearAdvanceForm,
  };
};
export default useCartFilter;
