import { FormInstance } from 'antd';
import { ChangeEvent, useEffect, useState } from 'react';

import {
  onGetDistricts,
  onGetProvinces,
  onGetWards,
} from 'redux/actions/Categories';
import { SelectOptionProps } from 'types/object';

const useAddressForm = ({
  form,
  dataSource,
}: {
  form: FormInstance;
  dataSource?: any;
  xs?: any;
  md?: any;
  xl?: any;
}) => {
  const [disabled, setDisabled] = useState({
    district: true,
    wards: true,
  });

  const [options, setOptions] = useState<any>({
    province: [],
    district: [],
    wards: [],
  });

  useEffect(() => {
    if (dataSource && Object.keys(dataSource).length > 0) {
      const province = dataSource?.province;
      const district = dataSource?.district;
      const wards = dataSource?.wards;
      form.setFieldsValue({
        province: province?.code,
        district: district?.code,
        wards: wards?.code,
      });
      fetchDistricts();
      fetchWards();
      setDisabled((pre) => ({
        ...pre,
        district: province ? false : true,
        wards: province && district ? false : true,
      }));
    }
  }, [dataSource]);

  useEffect(() => {
    const fetchProvince = async () => {
      const res = (await onGetProvinces()) || [];
      const options: Array<SelectOptionProps> = res?.map((item: any) => ({
        label: item.name,
        value: item.code,
      }));
      setOptions((pre) => ({
        ...pre,
        province: options,
      }));
    };
    fetchProvince();
  }, []);

  const fetchDistricts = async () => {
    const provinceId = form.getFieldValue('province');
    if (!provinceId) return;
    const res = (await onGetDistricts(provinceId)) || [];
    const options: Array<SelectOptionProps> = res?.map((item: any) => ({
      label: item.name,
      value: item.code,
    }));
    setOptions((pre) => ({
      ...pre,
      district: options,
    }));
  };

  const handleChangeProvince = (
    e: ChangeEvent<HTMLSelectElement>,
    option?: any,
  ): void => {
    form?.setFieldsValue({
      province: option?.value,
      district: null,
      wards: null,
    });
    if (!option) {
      setOptions((pre) => ({
        ...pre,
        district: [],
        wards: [],
      }));
      setDisabled((pre) => ({
        ...pre,
        district: true,
        wards: true,
      }));
      return;
    }
    fetchDistricts();
    setDisabled((pre) => ({
      ...pre,
      district: false,
      wards: true,
    }));
  };

  const fetchWards = async () => {
    const provinceId = form.getFieldValue('province');
    const districtId = form.getFieldValue('district');
    if (!provinceId || !districtId) return;
    const res: any = (await onGetWards(districtId, provinceId)) || [];
    const options: Array<SelectOptionProps> = res?.map((item: any) => ({
      label: item.name,
      value: item.code,
    }));
    setOptions((pre) => ({
      ...pre,
      wards: options,
    }));
  };

  const handleChangeDistrict = (
    e: ChangeEvent<HTMLSelectElement>,
    option?: any,
  ): void => {
    setDisabled((pre) => ({
      ...pre,
      wards: option ? false : true,
    }));
    form.setFieldsValue({
      district: option?.value,
      wards: null,
    });
    if (!option) {
      setOptions((pre) => ({
        ...pre,
        wards: [],
      }));
      return;
    }
    fetchWards();
  };

  return {
    disabled,
    options,
    handleChangeProvince,
    handleChangeDistrict,
  };
};

export default useAddressForm;
