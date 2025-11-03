import MemberItem from '../MemberItem';
import AppList from 'components/molecules/AppList';
import AppNotFound, { NotFoundType } from 'components/molecules/AppNotFound';
import { InviteInfoType } from '../..';
import { INVITEMODE } from 'redux/actions/EnterpriseMembers';

type MembersType = {
  data: Array<any>;
  loading: boolean;
  handleShowInvite: (info: InviteInfoType) => void;
};
const InviteList = (props: MembersType) => {
  const { data, loading, handleShowInvite } = props;
  return (
    <AppList
      loading={loading}
      dataSource={data}
      renderItem={(item) => (
        <MemberItem
          item={item}
          type={INVITEMODE.INVITE}
          handleShowInvite={handleShowInvite}
        />
      )}
      locale={{
        emptyText: <AppNotFound searchWithDefaultValues={true} />,
      }}
    ></AppList>
  );
};
export default InviteList;
