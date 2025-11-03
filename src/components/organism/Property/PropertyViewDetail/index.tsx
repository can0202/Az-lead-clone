import { Tabs } from 'antd';
import React, { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';

import IntlMessages from '@crema/utility/IntlMessages';
import { onGetPropertyDetailByCode } from 'redux/actions/Property';
import AppLoader from '@crema/components/AppLoader';
import AppTabs from 'components/atoms/AppTabs';
import { PropertyType } from 'shared/constants/AppVariables';

import styles from './style.module.scss';
import ContentTab1 from './ContentTab1';
import ContentTab2 from './ContentTab2';

type PropsTypes = {
  propertyCode: any;
};

const PropertyViewDetail = (props: PropsTypes) => {
  const { propertyCode } = props;
  const dispatch = useDispatch();
  const [loading, setLoading] = useState<boolean>(false);
  const [propertyDetails, setPropertyDetails] = useState<any>(null);
  const [dataSource, setDataSource] = useState<Array<any>>([]);

  const fetchPropertyDetails = async (propertyCode: string) => {
    setLoading(true);
    const res: any = await dispatch(onGetPropertyDetailByCode(propertyCode));
    const newDataSource: Array<any> = [];
    res?.configPickList?.configPickListOptions?.forEach(
      (item: any, index: number) => {
        const options = {
          index: index,
          value: item?.name,
          key: index,
        };
        newDataSource?.push(options);
      },
    );
    setDataSource(newDataSource);
    setPropertyDetails(res);
    setLoading(false);
  };
  useEffect(() => {
    fetchPropertyDetails(propertyCode);
  }, [propertyCode]);

  if (loading) return <AppLoader />;
  const configDataType = propertyDetails?.configDataType?.code;
  return (
    <>
      <AppTabs
        defaultActiveKey={'1'}
        destroyInactiveTabPane
        className={
          configDataType !== PropertyType.TYPE_LIST ? styles.property_hide : ''
        }
      >
        <Tabs.TabPane
          tab={<IntlMessages id="common.generalInfomation" />}
          key={'1'}
        >
          <ContentTab1 propertyDetails={propertyDetails} />
        </Tabs.TabPane>
        {configDataType === PropertyType.TYPE_LIST && (
          <Tabs.TabPane
            tab={<IntlMessages id="common.detailInfomation" />}
            key={'2'}
          >
            <ContentTab2 propertyDetails={propertyDetails} />
          </Tabs.TabPane>
        )}
      </AppTabs>
    </>
  );
};

export default PropertyViewDetail;
