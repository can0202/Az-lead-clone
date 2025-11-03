import { FormInstance } from 'antd';
import {
  Dispatch,
  SetStateAction,
  useCallback,
  useEffect,
  useState,
} from 'react';
import { useDispatch } from 'react-redux';
import dayjs from 'dayjs';
import { debounce } from 'lodash';

import { onGetCustomerDetailByCode } from 'redux/actions/Customer';
import { onGetFormDetail } from 'redux/actions/Form';
import { ActionType, PropertyType } from 'shared/constants/AppVariables';
import { createImageJson } from 'utils/FileHelper';
import { loadState, saveState } from 'utils/LocalStore';
import { dateTimeFormat } from 'shared/constants/AppConst';
import { onGetDistricts, onGetWards } from 'redux/actions/Categories';
import { checkValidateForm } from 'utils/FormUtils';
import { APIResponse } from 'types/models/Common';
import { AppModalProps } from 'components/molecules/AppModalV3';

const useFunc = (
  form: FormInstance,
  info: any,
  setFileList: Dispatch<SetStateAction<Array<any>>>,
  handleChangeModalProps: (values: AppModalProps) => void,
) => {
  const dispatch = useDispatch();

  const [loading, setLoading] = useState(false);
  const [renderLoading, setRenderLoading] = useState(false);
  const [customerDetails, setCustomerDetails] = useState<any>(null);
  const [thumbnailAvatar, setThumbnailAvatar] = useState<any>(null);
  const [propertyList, setPropertyList] = useState<
    Array<{
      code: string;
      name: string;
      label: string;
      id: string;
    }>
  >([]);
  const [res, setRes] = useState<APIResponse>(null);
  const [selectFields, setSelectFields] = useState<Array<string>>([]);
  const [optionalFields, setOptionalFields] = useState<Array<string>>([]);
  const [customerContacts, setCustomerContacts] = useState<any>([]);

  const [districtOptions, setDistrictOptions] =
    useState<{ label: string; value: string }[]>();

  const [wardOptions, setWardOptions] =
    useState<{ label: string; value: string }[]>();

  const [province, setProvince] = useState('');
  const [district, setDistrict] = useState('');
  const [ward, setWard] = useState('');
  const [isClick, setIsClick] = useState<boolean>(false);
  const handleRenderFormItem = async (isFisrtRender: boolean) => {
    setRenderLoading(true);
    const optionalList: Array<string> = [
      'email',
      'avatar',
      'tags',
      'inventoryInterested',
      'customerGroup',
      'customerSource',
      'staffInCharges',
      'specialStaffInCharges',
      'specialStaffInChargesExtra',
      'description',
      'fileAttachments',
      'checkbox',
    ];
    const formCode = 'BM2-HT';
    const forArea = false;
    const res: any = await dispatch(onGetFormDetail(formCode, forArea));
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
    if (isFisrtRender) {
      handleSetFormData([
        {
          key: 'propertyList',
          value: data,
        },
      ]);
    }
    setPropertyList(configProperties);
    setOptionalFields([...optionalList]);
    setSelectFields([...selectList]);
    setRenderLoading(false);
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
        return undefined;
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
  const handleFetchCustomerDetail = async (customerCode: string) => {
    if (!customerCode) {
      return;
    }
    setLoading(true);
    const res: any = await dispatch(onGetCustomerDetailByCode(customerCode));
    setRes(res);
    const resData = res?.data;
    const tagsOptions: Array<any> = resData?.tags ?? [];
    let formData: Array<any> = [];
    if (resData) {
      // Set values for static fields
      const customerSource = resData?.customerSource;
      const customerGroup = resData?.customerGroup;
      const tags = tagsOptions
        ? tagsOptions?.map((item: any) => item?.code)
        : undefined;
      const status = resData?.status ? resData?.status?.code : undefined;
      const staffInCharges: Array<any> = resData?.staffInCharges ?? [];
      const specialStaffInCharges: Array<any> =
        resData?.specialStaffInCharges || [];

      const specialStaffInChargesExtra: Array<any> =
        resData?.specialStaffInChargesExtra || [];

      const inventoryInterested: Array<any> =
        resData?.inventoryInterested || [];
      const customerContacts: Array<any> = resData?.customerContacts || [];
      setCustomerContacts(customerContacts);
      form.setFieldsValue({
        name: resData?.name,
        phone: resData?.phone,
        email: resData?.email,
        customerGroup: customerGroup ? customerGroup?.code : undefined,
        customerSource: customerSource ? customerSource?.code : undefined,
        tags: tags,
        status: status,
        description: resData?.description,
        staffInCharges: staffInCharges.map((item: any) => item?.code),
        specialStaffInCharges: specialStaffInCharges?.map(
          (item: any) => item?.code,
        ),
        specialStaffInChargesExtra: specialStaffInChargesExtra?.map(
          (item: any) => item?.code,
        ),
        inventoryInterested: inventoryInterested?.map(
          (item: any) => item?.code,
        ),
        customerType: resData?.customerType
          ? resData?.customerType?.code
          : undefined,
      });

      // File Attachments
      setThumbnailAvatar(resData?.avatar);
      const newFileAttachments: Array<any> = [];
      const fileAttachment: Array<any> = resData?.fileAttachments ?? [];
      fileAttachment?.map((item: any) => {
        const { id, url, fileName, extension, type } = item;
        newFileAttachments?.push(
          createImageJson(id, url, fileName, extension, type),
        );
      });
      setFileList(newFileAttachments);

      formData = [
        ...formData,
        {
          key: 'avatar',
          value: resData?.avatar ? [resData?.avatar?.id] : null,
        },
        {
          key: 'name',
          value: resData?.name ?? '',
        },
        {
          key: 'phone',
          value: resData?.phone ?? '',
        },
        {
          key: 'email',
          value: resData?.email ?? '',
        },
        {
          key: 'customerGroup',
          value: customerGroup ? customerGroup?.code : '',
        },
        {
          key: 'customerSource',
          value: customerSource ? customerSource?.code : '',
        },
        {
          key: 'tags',
          value: tags,
        },
        {
          key: 'status',
          value: status,
        },
        {
          key: 'description',
          value: resData?.description,
        },
        {
          key: 'staffInCharges',
          value: staffInCharges.map((item: any) => item?.code),
        },
        {
          key: 'specialStaffInCharges',
          value: specialStaffInCharges?.map((item: any) => item?.code),
        },
        {
          key: 'specialStaffInChargesExtra',
          value: specialStaffInChargesExtra?.map((item: any) => item?.code),
        },
        {
          key: 'inventoryInterested',
          value: inventoryInterested?.map((item: any) => item?.code),
        },
        {
          key: 'customerType',
          value: resData?.customerType ? resData?.customerType?.code : '',
        },
        {
          key: 'customerContacts',
          value: customerContacts,
        },
        {
          key: 'checkbox',
          value:
            specialStaffInCharges && specialStaffInCharges.length > 0
              ? true
              : false,
        },
      ];

      // Set values for flex fields
      const customerDetails: Array<any> = resData?.customerDetails;
      let data;
      let provinceCode;
      let districtCode;
      customerDetails?.map((item: any) => {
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

      formData = [
        ...formData,
        {
          key: 'propertyList',
          value: data,
        },
      ];
    }
    setCustomerDetails(resData);
    handleSetFormData(formData);
    setLoading(false);
  };

  useEffect(() => {
    const { type, record } = info;
    const customerCode = record?.code;
    const isFisrtRender = type === ActionType.ADD;
    handleRenderFormItem(isFisrtRender);
    handleFetchCustomerDetail(customerCode);
  }, [info]);
  const handleSetFormData = (dataItems: Array<{ key: string; value: any }>) => {
    const { draftString } = info;
    let draftData = { ...loadState(draftString) };
    dataItems?.forEach((item) => {
      draftData = {
        ...draftData,
        [item.key]: item.value,
      };
    });
    saveState(draftString, draftData);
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
        form.setFieldsValue({
          [propertyCode]: value,
          [district]: null,
          [ward]: null,
        });
        if (!value) {
          setDistrictOptions([]);
          setWardOptions([]);
          return value;
        }
        setWardOptions([]);
        handleGetAddressAPI(value);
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
        if (!value) {
          setWardOptions([]);
          return value;
        }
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
    const property: any = propertyList.find((item) => item.code === name[0]);
    const configDataType = property?.configDataType;
    let data: any;
    if (property) {
      const { draftString } = info;
      const draftData = loadState(draftString);
      const propertyList: any = draftData?.propertyList || [];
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
            ...propertyList,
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
    handleCheckFormData();
  };
  const handleFieldsChange = useCallback(
    debounce((e) => handleFieldsChangeDebound(e), 200),
    [optionalFields, propertyList],
  );
  const handleCheckFormData = () => {
    const isValid = checkValidateForm(form, optionalFields);
    handleChangeModalProps({ disabled: !isValid });
  };

  return {
    res,
    loading,
    renderLoading,
    customerDetails,
    propertyList,
    districtOptions,
    wardOptions,
    thumbnailAvatar,
    setThumbnailAvatar,
    handleSetFormData,
    handleFieldsChange,
    customerContacts,
    isClick,
    setIsClick,
  };
};

export default useFunc;
