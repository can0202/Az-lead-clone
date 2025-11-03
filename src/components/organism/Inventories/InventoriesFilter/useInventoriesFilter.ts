import { AppState } from '@auth0/auth0-react';
import { Form } from 'antd';
import dayjs from 'dayjs';
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import { TYPE_COMPONENT } from 'components/molecules/RenderAtormsFilter';
import { onGetFormDetail } from 'redux/actions/Form';
import { dateTimeFormat } from 'shared/constants/AppConst';
import ObjectHelper, { getSelectAllOptionsByValues } from 'utils/ObjectHelper';
import ArrayHelper from 'utils/ArrayHelper';

export const LOCAL_STORAGE_OPTIONS = 'advance_filter_options';
export const LOCAL_STORAGE_SELECTED_ITEMS = 'advance_filter_selected_items';

const useInventoriesFilter = (
  warehouseRecord: any,
  handleChangeSearchParam: (values: any) => void,
) => {
  const { categories } = useSelector<AppState, AppState['category']>(
    ({ category }) => category,
  );
  const dispatch = useDispatch();
  const [isNotication, setIsNotication] = useState(false);
  const [openPop, setOpenPop] = useState(false);
  const [statusOptions, setStatusOptions] = useState<
    Array<{ label: string; value: string }>
  >([]);
  const [selectedItems, setSelectedItems] = useState<Array<any>>([]);
  const [advanceOptions, setAdvanceOptions] = useState<Array<any>>([]);

  const [form] = Form.useForm();
  const [advanceForm] = Form.useForm();

  const initial: {
    searchText?: string;
    approveStatus?: string[];
  } = {
    searchText: '',
    approveStatus: [],
  };
  const [defaultValues, setDefaultValues] = useState(initial);
  const [currInitialValues, setCurrInitialValues] = useState<any>(initial);

  useEffect(() => {
    if (categories) {
      const options: Array<{ label: string; value: string }> =
        getSelectAllOptionsByValues(
          categories.inventoryApproveStatusShopCat || [],
        );
      setStatusOptions(options);
    }
  }, [categories]);

  useEffect(() => {
    if (warehouseRecord) {
      form.resetFields();
      setDefaultValues(initial);
      setIsNotication(false);
      setCurrInitialValues(initial);
    }
  }, [warehouseRecord]);

  useEffect(() => {
    if (openPop) {
      const dynamicFields = ['projects'];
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
          approveStatus: currInitialValues?.approveStatus,
        },
      );
      form.setFieldsValue(initialValues);
      setDefaultValues(currInitialValues);

      const formCode = warehouseRecord?.form?.code;
      fetchAdvanceOptions(formCode);
    }
  }, [openPop]);

  const handleSubmitForm = async () => {
    const advanceData = await getFormData();
    saveToLocalStorage(advanceData);
    const values = form.getFieldsValue();
    const emptyEmpty = ObjectHelper.isEmpty(values);
    setIsNotication(!emptyEmpty);
    setCurrInitialValues({
      ...defaultValues,
      searchText: values.searchText,
      approveStatus: values.approveStatus,
    });
    handleChangeSearchParam({
      ...values,
      page: 1,
      ...ArrayHelper.ConvertArrayToString(advanceData),
    });
    setOpenPop(false);
  };

  const handleCancelPop = () => {
    form.resetFields();
    setDefaultValues(initial);
    setSelectedItems([]);
    setAdvanceOptions([]);
    advanceForm.resetFields();
    setOpenPop(true);
  };

  const fetchAdvanceOptions = async (formCode: string) => {
    try {
      const cachedOptions = localStorage.getItem(LOCAL_STORAGE_OPTIONS);
      const {
        formCode: savedFormCode = '',
        configProperties: savedConfigProperties = [],
      } = cachedOptions
        ? (JSON.parse(cachedOptions) as {
            formCode?: string;
            configProperties?: any[];
          })
        : {};

      if (
        cachedOptions &&
        savedFormCode === formCode &&
        savedConfigProperties?.length > 0
      ) {
        setAdvanceOptions(savedConfigProperties);
        return;
      } else {
        advanceForm.resetFields();
        setSelectedItems([]);
        localStorage.removeItem(LOCAL_STORAGE_SELECTED_ITEMS);
      }
      const res: any = await dispatch(onGetFormDetail(formCode, false, true));
      const configProperties =
        res?.configProperties?.map((item: any) => ({
          ...item,
          label: item.name,
          value: item.code,
        })) || [];
      setAdvanceOptions(configProperties);
      const localStorageOptions = {
        formCode: formCode,
        configProperties: configProperties,
      };
      localStorage.setItem(
        LOCAL_STORAGE_OPTIONS,
        JSON.stringify(localStorageOptions),
      );
    } catch (error) {
      console.error('Failed to fetch options:', error);
    }
  };

  const saveToLocalStorage = (values: Record<string, any>) => {
    const storageData = {
      selectedItems: selectedItems.map((item) => item.value),
      formValues: values,
    };
    localStorage.setItem(
      LOCAL_STORAGE_SELECTED_ITEMS,
      JSON.stringify(storageData),
    );
  };

  const loadFromLocalStorage = () => {
    const storedData = localStorage.getItem(LOCAL_STORAGE_SELECTED_ITEMS);
    if (storedData) {
      const { selectedItems: savedItems, formValues } = JSON.parse(storedData);

      // Chuyển đổi giá trị phù hợp
      const restoredValues = Object.keys(formValues).reduce(
        (acc, key) => {
          const value = formValues[key];

          // Nếu là ngày, chuyển thành dayjs
          if (
            Array.isArray(value) &&
            value.length === 2 &&
            dayjs(value[0], dateTimeFormat[0], true).isValid()
          ) {
            acc[key] = [
              dayjs(value[0], dateTimeFormat[0]),
              dayjs(value[1], dateTimeFormat[0]),
            ];
          }
          // Nếu là RANGE_NUMBER, giữ nguyên mảng [min, max]
          else if (
            Array.isArray(value) &&
            value.length === 2 &&
            typeof value[0] === 'number'
          ) {
            acc[key] = value;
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

      const restoredItems = advanceOptions?.filter((item) =>
        savedItems.includes(item.value),
      );
      setSelectedItems(restoredItems);
    }
  };

  useEffect(() => {
    if (advanceOptions.length > 0 && openPop) {
      loadFromLocalStorage();
    }
  }, [advanceOptions, openPop]);

  const getFormData = async (): Promise<Record<string, any>> => {
    try {
      const values = await advanceForm.validateFields();

      const formData = selectedItems.reduce(
        (acc, item) => {
          const value = values[item.value];
          const type = item?.configDataType?.id;

          switch (type) {
            case TYPE_COMPONENT.INPUT_STR:
              acc[item.value] = value || '';
              break;
            case TYPE_COMPONENT.SELECT:
              acc[item.value] = value;
              break;
            case TYPE_COMPONENT.DATE:
              acc[item.value] = value
                ? [
                    value[0].format(dateTimeFormat[0]),
                    value[1].format(dateTimeFormat[0]),
                  ]
                : [];
              break;
            case TYPE_COMPONENT.INPUT_NUM:
              acc[item.value] = value;
              break;
            default:
              acc[item.value] = value;
          }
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
    isNotication,
    form,
    advanceForm,
    statusOptions,
    handleSubmitForm,
    openPop,
    setOpenPop,
    handleCancelPop,
    defaultValues,
    advanceOptions,
    setAdvanceOptions,
    selectedItems,
    setSelectedItems,
    handleClearAdvanceForm,
  };
};
export default useInventoriesFilter;
