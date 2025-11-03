import { FormInstance } from 'antd';
import { useCallback, useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import dayjs from 'dayjs';
import { debounce } from 'lodash';
import { AppState } from '@auth0/auth0-react';
import { useIntl } from 'react-intl';

import { loadState } from 'utils/LocalStore';
import { checkValidateForm } from 'utils/FormUtils';
import { onGetFormDetail } from 'redux/actions/Form';
import {
  ActionType,
  AttachmentType,
  PropertyType,
} from 'shared/constants/AppVariables';
import {
  onCheckDuplicateInventories,
  onGetInventoryDetailByCode,
} from 'redux/actions/Inventory';
import { createImageJson } from 'utils/FileHelper';
import { dateTimeFormat, pageSize } from 'shared/constants/AppConst';
import { onGetDistricts, onGetWards } from 'redux/actions/Categories';
import { AppDrawerProps } from 'components/molecules/AppDrawer';
import InventoriesDuplicateRealEstate from 'components/organism/Inventories/InventoriesDuplicateRealEstate';
import { AppModalProps } from 'components/molecules/AppModalV3';
import { getOptionsByValues } from 'utils/ObjectHelper';

import { InfoType } from '..';

const useStep1 = (
  info: InfoType,
  form: FormInstance,
  handleSetFormData: (dataItems: Array<{ key: string; value: any }>) => void,
  handleChangeModalProps: (values: AppModalProps) => void,
) => {
  const { type, record } = info;
  const dispatch = useDispatch();
  const { messages } = useIntl();
  const { categories } = useSelector<AppState, AppState['category']>(
    ({ category }) => category,
  );

  const [loading, setLoading] = useState(false);
  const [renderLoading, setRenderLoading] = useState(false);

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerProps, setDrawerProps] = useState<AppDrawerProps>({});
  const [priceDisabled, setPriceDisabled] = useState(false);
  const [labelChecked, setLabelChecked] = useState(false);
  const [editorValue, setEditorValue] = useState<string>('');
  const [selectFields, setSelectFields] = useState<Array<string>>([]);
  const [optionalFields, setOptionalFields] = useState<Array<string>>([
    'name',
    'description',
  ]);
  const [warehouseDefault, setWarehouseDefault] = useState<Array<any>>([]);
  const [propertyList, setPropertyList] = useState<
    Array<{
      code: string;
      name: string;
      label: string;
      id: string;
    }>
  >([]);

  const [districtOptions, setDistrictOptions] =
    useState<{ label: string; value: string }[]>();

  const [wardOptions, setWardOptions] =
    useState<{ label: string; value: string }[]>();

  const [province, setProvince] = useState('');
  const [district, setDistrict] = useState('');
  const [ward, setWard] = useState('');

  const warehouseSearchParams = {
    page: 1,
    pageSize: pageSize.LOAD_MORE,
    isLoadMore: true,
    viewMode: true,
    isAlphabet: true,
  };

  const handleFetchInventoryDetail = async (
    inventoryCode: string,
    warehouse: any,
  ) => {
    setLoading(true);
    await handleRenderFormItem(warehouse, true);
    const res: any = await dispatch(
      onGetInventoryDetailByCode(inventoryCode, false),
    );
    if (res) {
      let data: any = {};
      const price = res?.price;
      let priceValue;
      if (price) {
        priceValue = price;
        setLabelChecked(false);
      } else {
        priceValue = 'Liên hệ';
        setLabelChecked(true);
        setPriceDisabled(true);
      }
      const warehouse = getOptionsByValues([res?.inventoryWarehouse]);
      setWarehouseDefault(warehouse);

      form.setFieldsValue({
        productCode: res?.productCode,
        inventoryWarehouse: res?.inventoryWarehouse?.code,
        price: priceValue,
        name: res?.name,
      });
      setEditorValue(res?.description ?? '');
      const fileAttachments: Array<any> = [];
      const files: Array<any> = res?.fileAttachments ?? [];
      files?.map((item: any) => {
        const { id, fileName, type, mimeType, url, extention } = item;
        const typeUpload = type;
        const newFile = createImageJson(
          id,
          url,
          fileName,
          extention,
          typeUpload,
        );
        fileAttachments.push(newFile);
      });
      const thumbnailImages = fileAttachments.filter(
        (item: any) => item?.typeUpload == AttachmentType.THUMBNAIL_INVENTORY,
      );
      const inventoryImages = fileAttachments.filter(
        (item: any) => item?.typeUpload == AttachmentType.IMG_INVENTORY,
      );
      const inventoryDetails: Array<any> = res?.inventoryDetails;
      let provinceCode;
      let districtCode;
      inventoryDetails?.map((item: any) => {
        const configProperty = item?.configProperty;
        const value = item?.value;
        const propertyCode = configProperty?.code;
        const type = configProperty?.configDataType?.code;
        const fieldsValue = getFieldsValueFromType(value, type);

        const propertyJS: any = {
          [item?.configProperty?.code]: {
            code: propertyCode,
            value: value,
            pickListCode: item?.configProperty?.configPickList
              ? item?.configProperty?.configPickList?.code
              : null,
            isMultiChoice: item?.isMultiChoice ? true : false,
          },
        };
        data = { ...data, ...propertyJS };
        form.setFieldsValue({
          [item?.configProperty?.code]: fieldsValue ? fieldsValue : undefined,
        });
        switch (type) {
          case PropertyType.TYPE_PROVINCE:
            provinceCode = fieldsValue;
            handleGetAddressAPI(provinceCode);
            break;
          case PropertyType.TYPE_DISTRICT:
            districtCode = fieldsValue;
            handleGetAddressAPI(provinceCode, districtCode);
            break;
          default:
            break;
        }
      });
      handleSetFormData([
        {
          key: 'propertyList',
          value: data,
        },
        {
          key: 'productCode',
          value: res?.productCode,
        },
        {
          key: 'inventoryWarehouse',
          value: res?.inventoryWarehouse?.code,
        },
        {
          key: 'price',
          value: price,
        },
        {
          key: 'labelChecked',
          value: res?.price ? false : true,
        },
        {
          key: 'name',
          value: res.name,
        },
        {
          key: 'description',
          value: res.description,
        },
        {
          key: 'inventoryImages',
          value: inventoryImages,
        },
        {
          key: 'thumbnailImages',
          value: thumbnailImages,
        },
        {
          key: 'video',
          value: res?.video,
        },
      ]);
    }

    setLoading(false);
  };

  const getFieldsValueFromType = (fieldsValue: any, type: any) => {
    switch (type) {
      case PropertyType.TYPE_STR:
        return fieldsValue || '';
      case PropertyType.TYPE_NUM:
        return fieldsValue;
      case PropertyType.TYPE_LIST: {
        const fieldsValueArr: Array<any> = fieldsValue;
        return fieldsValueArr && fieldsValueArr.length > 0
          ? fieldsValueArr?.map((item: any) => item.code)
          : null;
      }
      case PropertyType.TYPE_LIST_CUSTOM: {
        const fieldsValueArr: Array<any> = fieldsValue;
        return fieldsValueArr && fieldsValueArr.length > 0
          ? fieldsValueArr?.map((item: any) => item.code)
          : null;
      }
      case PropertyType.TYPE_PROVINCE:
        return fieldsValue ?? null;
      case PropertyType.TYPE_DISTRICT:
        return fieldsValue ?? null;
      case PropertyType.TYPE_WARDS:
        return fieldsValue ?? undefined;
      case PropertyType.TYPE_DATE:
        return fieldsValue ? dayjs(fieldsValue, dateTimeFormat[0]) : undefined;
      default:
        return fieldsValue;
    }
  };

  const handleSetValueByDraftData = (dataSource: any) => {
    if (!dataSource || Object.keys(dataSource).length === 0) return;
    let priceValue;
    const priceChecked = dataSource?.labelChecked;
    if (priceChecked) {
      priceValue = 'Liên hệ';
      setLabelChecked(true);
      setPriceDisabled(true);
    } else {
      priceValue = dataSource?.price;
      setLabelChecked(false);
      setPriceDisabled(false);
    }

    form.setFieldsValue({
      inventoryWarehouse: dataSource?.inventoryWarehouse?.name,
      productCode: dataSource?.productCode,
      name: dataSource.name,
      price: priceValue,
    });
    setEditorValue(dataSource.description ?? '');
    const propertyList: any = dataSource?.propertyList || {};
    let provinceCode;
    let districtCode;
    for (const [key, value] of Object.entries(propertyList)) {
      const propertyInfo: any = value;
      const propertyType = propertyInfo?.type;
      const fieldsValue = getFieldsValueFromType(
        propertyInfo?.value,
        propertyType,
      );
      form.setFieldsValue({
        [key]: fieldsValue ? fieldsValue : undefined,
      });
      switch (propertyType) {
        case PropertyType.TYPE_PROVINCE:
          provinceCode = fieldsValue;
          handleGetAddressAPI(provinceCode);
          break;
        case PropertyType.TYPE_DISTRICT:
          districtCode = fieldsValue;
          handleGetAddressAPI(provinceCode, districtCode);
          break;
        default:
          break;
      }
    }
  };

  const handleGetAddressAPI = async (
    provinceCode: string,
    districtCode?: string,
  ) => {
    if (districtCode && provinceCode) {
      const res: any = await onGetWards(districtCode, provinceCode);
      setWardOptions(
        res?.map((item: any) => {
          return {
            label: item.name,
            value: item.code,
          };
        }),
      );
      return;
    }
    if (provinceCode) {
      const res: any = await onGetDistricts(provinceCode);
      setDistrictOptions(
        res?.map((item: any) => {
          return {
            label: item.name,
            value: item.code,
          };
        }),
      );
    }
  };

  const getFieldsValueFormItem = async (
    property: any,
    value: any,
    form: FormInstance,
  ) => {
    const configDataTypeCode = property?.configDataType?.code;
    const propertyCode = property?.code;
    switch (configDataTypeCode) {
      case PropertyType.TYPE_PROVINCE: {
        const formData = form.getFieldsValue();
        const provinceCode = formData[province];
        form.setFieldsValue({
          [propertyCode]: value,
          [district]: null,
          [ward]: null,
        });
        setDistrictOptions([]);
        setWardOptions([]);
        handleGetAddressAPI(provinceCode);
        return value;
      }
      case PropertyType.TYPE_DISTRICT: {
        const formData = form.getFieldsValue();
        const provinceCode = formData[province];
        const districtCode = formData[district];
        form.setFieldsValue({
          [propertyCode]: value,
          [ward]: null,
        });
        setWardOptions([]);
        handleGetAddressAPI(provinceCode, districtCode);
        return value;
      }
      case PropertyType.TYPE_WARDS: {
        return value;
      }
      case PropertyType.TYPE_DATE: {
        return value ? value.format(dateTimeFormat[0]) : undefined;
      }
      case PropertyType.TYPE_LIST: {
        const isMultiChoice = property?.isMultiChoice;
        let selectValue;
        if (isMultiChoice) {
          selectValue = value?.map((item: any) => {
            return {
              code: item,
            };
          });
        } else {
          selectValue = value
            ? [
                {
                  code: value,
                },
              ]
            : [];
        }
        return selectValue || [];
      }
      case PropertyType.TYPE_LIST_CUSTOM: {
        const isMultiChoice = property?.isMultiChoice;
        let selectValue;
        if (isMultiChoice) {
          selectValue = value?.map((item: any) => {
            return {
              code: item,
            };
          });
        } else {
          selectValue = value
            ? [
                {
                  code: value,
                },
              ]
            : [];
        }
        return selectValue || [];
      }
      default:
        return value;
    }
  };

  const handleFieldsChangeDebound = async (e: any) => {
    const fieldInfo = e[0];
    const { name, value } = fieldInfo;
    const draftString =
      type === ActionType.ADD ? 'add-product' : 'update-product';
    const source = loadState(draftString);
    const currPropertyList: any = source?.propertyList || [];
    const property: any = propertyList.find((item) => item.code === name[0]);
    const configDataType = property?.configDataType;
    let data: any;
    if (property) {
      const fieldsValue = await getFieldsValueFormItem(property, value, form);
      const propertyJS: any = {
        [property.code]: {
          code: property?.code,
          value: fieldsValue,
          pickListCode: property.configPickList
            ? property.configPickList?.code
            : null,
          type: configDataType?.code ?? '',
          isMultiChoice: property?.isMultiChoice,
        },
      };

      data = [
        {
          key: 'propertyList',
          value: {
            ...currPropertyList,
            ...propertyJS,
          },
        },
      ];
    } else {
      data = [
        {
          key: name[0],
          value: selectFields.includes(name[0])
            ? {
                key: name[0],
                value: value,
              }
            : value,
          id: property?.id,
        },
      ];
    }
    handleSetFormData(data);
    if (name[0] != 'inventoryWarehouse') handleCheckFormData();
  };

  const handleFieldsChange = useCallback(
    debounce((e) => handleFieldsChangeDebound(e), 200),
    [optionalFields, propertyList],
  );

  const handleCheckFormData = () => {
    const isValidForm: boolean = checkValidateForm(form, optionalFields);
    handleChangeModalProps({
      disabled: !isValidForm,
    });
  };
  const handleChangeLabelCheckBox = (e) => {
    const value = e.target.checked;
    setLabelChecked(value);
    if (value) {
      form.setFieldsValue({
        price: 'Liên hệ',
      });
      setPriceDisabled(true);
      const data = [
        {
          key: 'labelChecked',
          value: true,
        },
      ];
      handleSetFormData(data);
    } else {
      form.setFieldsValue({
        price: null,
      });
      setPriceDisabled(false);
      const data = [
        {
          key: 'labelChecked',
          value: false,
        },
      ];
      handleSetFormData(data);
    }
    handleCheckFormData();
  };

  const validateProductCode = async (productCode: string) => {
    const res = await onCheckDuplicateInventories(productCode);

    if (res) {
      throw new Error(res?.message ?? 'Mã SP đã tồn tại');
    }
  };

  const debouncedValidate = useCallback(
    debounce(async (productCode: string, callback) => {
      try {
        await validateProductCode(productCode);
        callback(); // If validation is successful, proceed with form validation
      } catch (error) {
        callback(error?.message); // Pass error to the callback
      } finally {
      }
    }, 250),
    [],
  );

  const productCodeValidator = async (_, value) => {
    if (!value) {
      return Promise.resolve();
    }
    return new Promise((resolve, reject) => {
      debouncedValidate(value, (error) => {
        if (error) {
          reject(error);
        } else {
          resolve('');
        }
      });
    });
  };

  const handleOpenDuplicateRealEstateDrawer = () => {
    const productCode = form.getFieldValue('productCode');
    setDrawerProps((pre) => ({
      ...pre,
      title: messages['common.listOfDuplicateRealEstate'] as string,
      children: (
        <InventoriesDuplicateRealEstate
          productCode={productCode}
          warehouseCode={''}
        />
      ),
      width: 720,
      styles: {
        body: {
          background: 'transparent',
          overflow: 'hidden',
        },
      },
    }));
    setDrawerOpen(true);
  };

  const handleRenderFormItem = async (values: any, isEdit = false) => {
    const formCode = values?.form?.code;
    if (!formCode) return;
    setRenderLoading(true);
    const optionalList: any = ['name', 'description'];
    const res: any = await dispatch(onGetFormDetail(formCode));
    let configProperties: Array<any> = res?.configProperties || [];
    configProperties = configProperties.filter(
      (item: any) => !item.isInvisible,
    );
    const selectList: any = [];
    let data: any = {};
    const provinceInfo = configProperties.filter(
      (item: any) => item.configDataType.code1 == PropertyType.TYPE_PROVINCE,
    );
    setProvince(provinceInfo[0]?.code);
    const districtInfo = configProperties.filter(
      (item: any) => item.configDataType.code1 == PropertyType.TYPE_DISTRICT,
    );
    setDistrict(districtInfo[0]?.code);

    const wardInfo = configProperties.filter(
      (item: any) => item.configDataType.code1 == PropertyType.TYPE_WARDS,
    );
    setWard(wardInfo[0]?.code);

    configProperties?.map((item: any) => {
      const isList =
        item?.configPickList && Object.keys(item?.configPickList).length > 0;
      const isRequire = item?.isRequired;
      if (!isRequire) {
        optionalList.push(item.code);
      }
      const valueForInput = '';
      const valueForPickList = [];
      if (isList) {
        selectList.push(item.code);
      }
      // Set Form Data
      const propertyJS: any = {
        [item.code]: {
          code: item?.code,
          value: isList ? valueForPickList : valueForInput,
          pickListCode: isList ? item?.configPickList?.code : null,
          type: item?.configDataType?.code ?? '',
          isMultiChoice: item?.isMultiChoice ? true : false,
        },
      };
      data = { ...data, ...propertyJS };
    });
    if (!isEdit) {
      handleSetFormData([
        {
          key: 'propertyList',
          value: data,
        },
      ]);
    }

    setPropertyList(configProperties);
    setOptionalFields(optionalList);
    setSelectFields([...selectFields, ...selectList]);
    handleChangeModalProps({
      disabled: true,
    });
    setRenderLoading(false);
  };

  useEffect(() => {
    const { record } = info;
    if (!record) return;
    const inventoryCode = record?.code;
    const warehouse = record?.inventoryWarehouse;
    handleFetchInventoryDetail(inventoryCode, warehouse);
  }, [info]);

  return {
    loading,
    renderLoading,
    propertyList,
    handleFieldsChange,
    editorValue,
    setEditorValue,
    districtOptions,
    wardOptions,
    labelChecked,
    handleChangeLabelCheckBox,
    priceDisabled,
    setPriceDisabled,
    drawerOpen,
    setDrawerOpen,
    drawerProps,
    handleOpenDuplicateRealEstateDrawer,
    productCodeValidator,
    warehouseSearchParams,
    handleRenderFormItem,
    setLabelChecked,
    warehouseDefault,
  };
};

export default useStep1;
