import { Col, Row } from 'antd';
import { useDispatch } from 'react-redux';
import { useCallback, useEffect, useState } from 'react';
import { debounce } from 'lodash';
import { FormInstance } from 'antd/lib';

import AppText from 'components/atoms/AppText';
import AppInput from 'components/atoms/AppInput';
import AppForm from 'components/atoms/AppForm';
import AppFormItem from 'components/atoms/AppFormItem';
import { onGetPlacesAutocomplete } from 'redux/actions/Map';
import { SelectOptionProps } from 'types/object';
import AppLoader from '@crema/components/AppLoader';
import AppAutoComplete from 'components/atoms/AppAutoComplete';
import NotFoundSelect from 'components/atoms/NotFoundSelect';

import AppMap from '../AppMap';
import { MapClass } from '../AppMap/map';
import styles from './index.module.scss';

type SelectCoordinatesProps = {
  form: FormInstance;
  defaultValue?: string;
};

const SelectCoordinates = (props: SelectCoordinatesProps) => {
  const { form, defaultValue } = props;
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);
  const [keyword, setKeyword] = useState('');
  const [options, setOptions] = useState<SelectOptionProps[]>([]);
  const [map, setMap] = useState<MapClass>(null);
  const handleSearch = useCallback(
    debounce(async (keyword) => {
      setKeyword(keyword);
      if (!keyword) {
        setOptions([]);
        return;
      }
      setLoading(true);
      setOptions([]);
      const res: any = await dispatch(onGetPlacesAutocomplete(keyword));
      const options: Array<SelectOptionProps> = res?.map((item: any) => ({
        ...item,
        value: item?.fullAddress,
      }));
      const uniqueOptions = options.filter(
        (v, i, a) => a.findIndex((t) => t.value === v.value) === i,
      );
      setOptions(uniqueOptions);
      setLoading(false);
    }, 200),
    [],
  );

  const handleMarkerPlaced = (location: google.maps.LatLngLiteral) => {
    const lat = location.lat ?? ' ';
    const lng = location.lng ?? ' ';
    form.setFieldsValue({
      coordinates: `${lat},${lng}`,
    });
  };

  const handleChange = (e, option: any) => {
    if (!option || Object.keys(option).length === 0) {
      return;
    }
    const lat = option?.lat;
    const lng = option?.lng;
    const fullAddress = option?.fullAddress;
    form.setFieldsValue({
      coordinates: `${lat},${lng}`,
      address: fullAddress,
    });
    map.setMarket({ lat, lng });
  };

  const getLatLngDefaultValue = (defaultValue: string) => {
    if (!defaultValue) {
      return { lat: 16.032494973618622, lng: 108.21647772640443 };
    }
    const [lat = '', lng = ''] = defaultValue.split(',');
    return { lat: Number(lat), lng: Number(lng) };
  };

  useEffect(() => {
    const mapElementId = 'map';
    const { lat, lng } = getLatLngDefaultValue(defaultValue);
    const initialLocation = { lat, lng };
    handleMarkerPlaced(initialLocation);
    const map: MapClass = new MapClass(
      initialLocation,
      mapElementId,
      handleMarkerPlaced,
    );

    setMap(map);
  }, [defaultValue]);
  return (
    <AppForm form={form}>
      <Row gutter={[16, 16]}>
        <Col xs={24}>
          <AppText strong>
            Nhập tọa độ hoặc chọn vị trí sản phẩm trên bản đồ
          </AppText>
        </Col>
        <Col xs={24}>
          <AppAutoComplete
            filterOption={false}
            placeholder="Tìm kiếm vị trí"
            onSearch={handleSearch}
            onChange={handleChange}
            options={options}
            notFoundContent={
              loading ? (
                <AppLoader size="small" />
              ) : keyword ? (
                <NotFoundSelect />
              ) : null
            }
          />
        </Col>
        <Col xs={24}>
          <AppMap
            defaultValue={defaultValue}
            onMarkerPlaced={handleMarkerPlaced}
          />
        </Col>
        <Col xs={24}>
          <AppFormItem name="address" label="Vị trí">
            <AppInput disabled type="text" className={styles.map_input} />
          </AppFormItem>
        </Col>
        <Col xs={24}>
          <AppFormItem name="coordinates" label="Tọa độ">
            <AppInput disabled type="text" className={styles.map_input} />
          </AppFormItem>
        </Col>
      </Row>
    </AppForm>
  );
};

export default SelectCoordinates;
