import React from 'react';

import PropertyTypeView from 'components/molecules/PropertyTypeView';
import PickListTypeTable from 'components/molecules/PropertyTypeView/PickListTypeTable';

type Props = {
  propertyDetails: any;
};

const ContentTab2 = (props: Props) => {
  const { propertyDetails } = props;
  return <PickListTypeTable record={propertyDetails} />;
};

export default ContentTab2;
