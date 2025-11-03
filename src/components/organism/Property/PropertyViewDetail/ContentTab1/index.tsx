import { Col, Row } from 'antd';
import React from 'react';

import DescriptionDisplay from 'components/molecules/DescriptionDisplay';
import RowDisplayV2 from 'components/molecules/RowDisplayV2';
import PropertyTypeView from 'components/molecules/PropertyTypeView';
import { PropertyType } from 'shared/constants/AppVariables';
import { FormatNumberDisplay } from 'helpers/FormatNumber';

import styles from '../style.module.scss';

type Props = {
  propertyDetails: any;
};

const ContentTab1 = (props: Props) => {
  const { propertyDetails } = props;
  const configDataType = propertyDetails?.configDataType?.code;

  return (
    <Row
      gutter={[16, 16]}
      style={{ marginBottom: '10px' }}
      className={styles.info_property}
    >
      <Col xs={24}>
        <RowDisplayV2
          responsiveType="basic"
          labelId="common.propertyName"
          valueId={propertyDetails?.name}
          ellipsis={false}
          divider={true}
        />
      </Col>
      <Col xs={24}>
        <RowDisplayV2
          responsiveType="basic"
          labelId="common.dataType"
          valueId={propertyDetails?.configDataType?.name}
          ellipsis={false}
          divider={true}
        />
      </Col>
      {configDataType === PropertyType.TYPE_STR && (
        <>
          <Col xs={24}>
            <RowDisplayV2
              responsiveType="basic"
              labelId="common.minimumNumberOfCharacters"
              valueId={FormatNumberDisplay(propertyDetails?.minLength || 0)}
              ellipsis={false}
              divider={true}
            />
          </Col>
          <Col xs={24}>
            <RowDisplayV2
              responsiveType="basic"
              labelId="common.maximumNumberOfCharacters"
              valueId={FormatNumberDisplay(propertyDetails?.maxLength || 0)}
              ellipsis={false}
              divider={true}
            />
          </Col>
        </>
      )}
      {configDataType === PropertyType.TYPE_NUM && (
        <>
          <Col xs={24}>
            <RowDisplayV2
              responsiveType="basic"
              labelId="common.minValue"
              valueId={FormatNumberDisplay(propertyDetails?.minValue || 0)}
              ellipsis={false}
              divider={true}
            />
          </Col>
          <Col xs={24}>
            <RowDisplayV2
              responsiveType="basic"
              labelId="common.maxValue"
              valueId={FormatNumberDisplay(propertyDetails?.maxValue || 0)}
              ellipsis={false}
              divider={true}
            />
          </Col>
        </>
      )}
      {configDataType === PropertyType.TYPE_LIST && (
        <Col xs={24}>
          <RowDisplayV2
            responsiveType="basic"
            labelId="common.list"
            valueId={propertyDetails?.configPickList?.name ?? '-'}
            ellipsis={false}
            divider={true}
          />
        </Col>
      )}

      <Col xs={24}>
        <DescriptionDisplay description={propertyDetails?.description} />
      </Col>
      <Col xs={24}>
        <PropertyTypeView record={propertyDetails} />
      </Col>
    </Row>
  );
};

export default ContentTab1;
