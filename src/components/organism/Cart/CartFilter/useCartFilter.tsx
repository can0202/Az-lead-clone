import { Form } from 'antd';
import { useEffect, useState, useCallback } from 'react';
import { useDispatch } from 'react-redux';
import dayjs from 'dayjs';

import { TYPE_COMPONENT } from 'components/molecules/RenderAtormsFilter';
import { onGetFormDetail } from 'redux/actions/Form';
import { dateTimeFormat, pageSize } from 'shared/constants/AppConst';
import ObjectHelper from 'utils/ObjectHelper';
import ArrayHelper from 'utils/ArrayHelper';

export const LOCAL_STORAGE_OPTIONS = 'cart_advance_filter_options';
export const LOCAL_STORAGE_SELECTED_ITEMS =
  'cart_advance_filter_selected_items';

const initialFormState = {
  searchText: '',
  formCodes: '',
  inventoryWarehouseCode: [],
};

const useCartFilter = (handleChangeSearchParams: (params: any) => void) => {
  const dispatch = useDispatch();
  const [form] = Form.useForm();
  const [advanceForm] = Form.useForm();
  const [advanceOptions, setAdvanceOptions] = useState<any[]>([]);
  const [selectedItems, setSelectedItems] = useState<any[]>([]);
  const [disabledAdvanceForm, setDisabledAdvanceForm] = useState(false);

  const [openPop, setOpenPop] = useState(false);
  const [isNotication, setIsNotication] = useState<boolean>(false);
  const [defaultValues, setDefaultValues] = useState<any>(initialFormState);
  const [currInitialValues, setCurrInitialValues] = useState(initialFormState);

  const warehouseSearchParams = useCallback(
    () => ({
      page: 1,
      pageSize: pageSize.LOAD_MORE,
      isLoadMore: true,
      viewMode: true,
      isAlphabet: true,
    }),
    [],
  );

  const formSearchParams = useCallback(
    () => ({
      page: 1,
      pageSize: pageSize.LOAD_MORE,
      searchText: '',
      isLoadMore: true,
      isAlphabet: true,
    }),
    [],
  );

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

  const handleSearch = async () => {
    const values = form.getFieldsValue();
    const advanceData = await getFormData();
    setCurrInitialValues({
      ...defaultValues,
      searchText: values.searchText,
      formCodes: values.formCodes,
    });

    handleChangeSearchParams({
      ...values,
      page: 1,
      dynamicQuery: {
        ...ArrayHelper.ConvertArrayToString(advanceData),
      },
    });
  };

  const handleConfirmPop = () => {
    handleSearch();
    setOpenPop(false);
  };

  const handleCancelPop = () => {
    form.resetFields();
    setDefaultValues(initialFormState);
    setOpenPop(true);
  };

  const handleChangeSelect = (e: any, option: any, fieldName: string) => {
    setDefaultValues((prev) => ({ ...prev, [fieldName]: option }));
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
    if (openPop) {
      const initialValues = {
        searchText: currInitialValues.searchText,
        formCodes: currInitialValues.formCodes || undefined,
        inventoryWarehouseCode: (
          currInitialValues.inventoryWarehouseCode || []
        ).map((item: any) => item?.value?.toString()),
      };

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
    setIsNotication(!ObjectHelper.isEmpty(currInitialValues));
  }, [currInitialValues]);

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
    formSearchParams,
    warehouseSearchParams,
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
