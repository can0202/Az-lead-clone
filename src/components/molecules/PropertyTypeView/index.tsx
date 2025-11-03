import { PropertyType } from 'shared/constants/AppVariables';

import StringType from './StringType';
import DateType from './DateType';
import PickListType from './PickListType';
import NumberType from './NumberType';
import VarsMapType from './VarsMapType';

type PropsTypes = {
  record: any;
};
const PropertyTypeView = (props: PropsTypes) => {
  const { record } = props;
  const configDataType = record?.configDataType?.code;
  switch (configDataType) {
    case PropertyType.TYPE_STR:
      return <StringType record={record} />;
    case PropertyType.TYPE_NUM:
      return <NumberType record={record} />;
    case PropertyType.TYPE_DATE:
      return <DateType record={record} />;
    case PropertyType.TYPE_LIST:
      return <PickListType record={record} />;
    case PropertyType.TYPE_LIST_CUSTOM:
      return <PickListType record={record} />;
    case PropertyType.TYPE_AREA:
      return <></>;
    case PropertyType.TYPE_VARS_MAP:
      return <VarsMapType record={record} />;
    default:
      return <StringType record={record} />;
  }
};

export default PropertyTypeView;
