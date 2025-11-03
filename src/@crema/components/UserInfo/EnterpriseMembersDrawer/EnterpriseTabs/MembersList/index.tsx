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
const MembersList = (props: MembersType) => {
  const { data, loading, handleShowInvite } = props;
  return (
    <AppList
      loading={loading}
      dataSource={data}
      renderItem={(item) => (
        <MemberItem
          item={item}
          type={INVITEMODE.MEMBERS}
          handleShowInvite={handleShowInvite}
        />
      )}
      locale={{
        emptyText: <AppNotFound searchWithDefaultValues={true} />,
      }}
    ></AppList>
  );
};
export default MembersList;
