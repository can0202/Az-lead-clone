import AppTabs from 'components/atoms/AppTabs';
import { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import {
  INVITEMODE,
  onGetShopCooperated,
} from 'redux/actions/EnterpriseMembers';
import MembersList from './MembersList';
import InviteList from './InviteList';
import { InviteInfoType } from '..';
type EnterpriseTabsProps = {
  activeKey: INVITEMODE;
  setActiveKey: (key: INVITEMODE) => void;
  handleShowInvite: (info: InviteInfoType) => void;
};
const EnterpriseTabs = (props: EnterpriseTabsProps) => {
  const { activeKey, setActiveKey, handleShowInvite } = props;
  const dispatch = useDispatch();
  const [data, setData] = useState<any>([]);
  const [loading, setLoading] = useState(false);
  const [totalInvites, setTotalInvites] = useState(0);
  const [totalCooperate, setTotalCooperate] = useState(0);

  const fetchGetShopCooperated = async (inviteMode: INVITEMODE) => {
    setLoading(true);
    const res: any = await dispatch(onGetShopCooperated(inviteMode));
    const shops = res?.shops || [];
    setData(shops);
    setTotalInvites(res?.totalInvites || 0);
    setTotalCooperate(res?.totalCooperate || 0);
    setLoading(false);
  };
  useEffect(() => {
    fetchGetShopCooperated(activeKey);
  }, [activeKey]);

  const items = [
    {
      key: '1',
      label: `Lời mời (${totalInvites})`,
      children: (
        <InviteList
          data={data}
          loading={loading}
          handleShowInvite={handleShowInvite}
        />
      ),
    },
    {
      key: '2',
      label: `Thành viên doanh nghiệp (${totalCooperate})`,
      children: (
        <MembersList
          data={data}
          loading={loading}
          handleShowInvite={handleShowInvite}
        />
      ),
    },
  ];
  return (
    <AppTabs
      style={{ marginTop: -16 }}
      items={items}
      activeKey={activeKey}
      onChange={(e) => {
        const inviteMode = e as INVITEMODE;
        setActiveKey(inviteMode);
      }}
    />
  );
};
export default EnterpriseTabs;
