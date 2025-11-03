import React from 'react';
import { useIntl } from 'react-intl';
import AppLanguageSwitcher from '../../AppLanguageSwitcher';
import AppHeaderMessages from '../../AppHeaderMessages';
import {
  StyledAppHeader,
  StyledAppHeaderMobile,
  StyledAppHeaderSectionDesk,
  StyledAppHeaderSectionMobile,
} from './index.styled';
import { Col, Dropdown, Row } from 'antd';
import UserInfo from '@crema/components/UserInfo';
import AppTypo from 'components/atoms/AppTypo';
import AppConfiguration from '@crema/components/AppConfiguration';
import AppNotification from '@crema/components/AppNotification';
import HamburgerMenu from '../../../../assets/icon/HamburgerMenu.svg';
import { StyledDropdownWrapper } from '../index.styled';
import { FiMoreVertical } from 'react-icons/fi';
import AppText from 'components/atoms/AppText';
// import AppNotificationsTwoModal from '@crema/components/AppNotificationsTwoModal';

const items = [
  { key: 1, label: <AppHeaderMessages /> },
  { key: 2, label: <AppLanguageSwitcher /> },
];

type Props = {
  onToggleSidebar: (isCollapsed: boolean) => void;
  isCollapsed: boolean;
  titleText: React.ReactNode | string;
};
const AppHeader: React.FC<Props> = ({
  isCollapsed,
  onToggleSidebar,
  titleText,
}) => {
  const { messages } = useIntl();
  return (
    <StyledAppHeader>
      <Row
        justify={'space-between'}
        align={'middle'}
        wrap={false}
        style={{ width: '100%' }}
      >
        <Col flex={'none'} style={{ display: 'flex', alignItems: 'center' }}>
          <a className="trigger" onClick={() => onToggleSidebar(!isCollapsed)}>
            <img src={HamburgerMenu.src} alt="" />
          </a>
          <div className="title_header">
            <AppText ellipsis>{titleText}</AppText>
          </div>
        </Col>
        <Col>
          <StyledAppHeaderSectionDesk>
            {/* <AppLanguageSwitcher /> */}
            {/* <AppHeaderMessages /> */}
            <AppConfiguration />
            {/* <AppNotificationsTwoModal /> */}
            <AppNotification />
            <UserInfo />
          </StyledAppHeaderSectionDesk>
          <StyledAppHeaderMobile>
            <AppConfiguration />
            <AppNotification />
            <UserInfo />
          </StyledAppHeaderMobile>
        </Col>
      </Row>
    </StyledAppHeader>
  );
};

export default AppHeader;
