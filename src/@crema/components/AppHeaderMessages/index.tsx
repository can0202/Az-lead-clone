import React from 'react';
import MessageItem from './MessageItem';
import IntlMessages from '@crema/utility/IntlMessages';

import { Dropdown, List } from 'antd';
import { AiOutlineMail } from 'react-icons/ai';
import {
  DropDownWrapper,
  StyledAppScrollbar,
  StyledHeaderMsgBtn,
  StyledHeaderMsgIcon,
  StyledHeaderMsgLink,
  StyledHeaderMsgLinkText,
} from './index.styled';

const items = [];
const AppHeaderMessages = () => {
  return (
    <DropDownWrapper>
      <Dropdown
        menu={{ items }}
        overlayClassName="header-messages"
        getPopupContainer={(triggerNode) => triggerNode}
        trigger={['click']}
      >
        <StyledHeaderMsgLink onClick={(e) => e.preventDefault()}>
          <StyledHeaderMsgIcon>
            <AiOutlineMail />
          </StyledHeaderMsgIcon>
          <StyledHeaderMsgLinkText>
            <IntlMessages id="dashboard.messages" />
          </StyledHeaderMsgLinkText>
        </StyledHeaderMsgLink>
      </Dropdown>
    </DropDownWrapper>
  );
};

export default AppHeaderMessages;
