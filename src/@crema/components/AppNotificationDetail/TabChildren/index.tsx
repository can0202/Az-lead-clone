import useTabChildren from './useTabChildren';

type PropsTypes = {
  code: string;
  activeKey: string;
};
const TabChildren = (props: PropsTypes) => {
  const { code, activeKey } = props;
  const { loading, listDataSource, fetchNotificationsByGroup } = useTabChildren(
    code,
    activeKey,
  );
  return <div></div>;
};

export default TabChildren;
