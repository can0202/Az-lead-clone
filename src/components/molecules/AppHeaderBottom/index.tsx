import React from 'react';
import { Flex } from 'antd';

import { StyledMainHeaderBottom } from './AppHeaderBottom.styled';

type HeaderBottomProps = {
  leftChild?: React.ReactNode;
  rightChild?: React.ReactNode;
};

const AppHeaderBottom = (props: HeaderBottomProps) => {
  const { leftChild, rightChild } = props;
  return (
    <StyledMainHeaderBottom>
      <Flex
        align="center"
        justify={'space-between'}
        style={{ height: '100%' }}
        className="row-header-bottom"
        gap={24}
      >
        {leftChild && (
          <Flex
            gap={10}
            justify="flex-start"
            align="center"
            className="left-header-bottom"
          >
            {leftChild}
          </Flex>
        )}
        {rightChild && <Flex justify="flex-end">{rightChild}</Flex>}
      </Flex>
    </StyledMainHeaderBottom>
  );
};

export default AppHeaderBottom;
