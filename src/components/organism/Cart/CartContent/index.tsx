import React from 'react';
import { Card, Col, Row } from 'antd';
import styled from 'styled-components';

import { useThemeContext } from '@crema/context/AppContextProvider/ThemeContextProvider';
import AppCollapse from 'components/atoms/AppCollapse';
import AppLoader from '@crema/components/AppLoader';
import AppNotFound, { NotFoundType } from 'components/molecules/AppNotFound';
import ObjectHelper from 'utils/ObjectHelper';

import styles from './style.module.scss';
import useCartContent from './useCartContent';

type Props = {
  loading: boolean;
  dataSource: Array<any>;
  searchParams: any;
};

interface StyledCollapsePanel {
  backgroundColor?: string;
  backgroundImage?: string;
}

export const StyledCollapsePanel = styled.div<StyledCollapsePanel>`
  .ant-collapse-item-active .ant-collapse-header {
    background: ${({ backgroundColor }) =>
      backgroundColor || 'rgba(255, 255, 255, 0.50)'};
    ${({ backgroundImage }) =>
      backgroundImage != undefined &&
      `background-image: url(${backgroundImage})`};
    &:hover {
      background: ${({ backgroundColor }) =>
        backgroundColor || 'rgba(255, 255, 255, 0.50)'};
      ${({ backgroundImage }) =>
        backgroundImage != undefined &&
        `background-image: url(${backgroundImage})`};
    }
  }
`;

const CartContent = (props: Props) => {
  const { loading, dataSource, searchParams } = props;
  const { theme } = useThemeContext();

  const background = theme?.palette?.background?.paper;
  const backgroundImage = theme?.palette?.backgroundImage?.url;
  const searchWithDefaultValues = ObjectHelper.isEmpty(searchParams, [
    'page',
    'pageSize',
  ]);

  const { items, activePanel, setActivePanel } = useCartContent(
    dataSource,
    searchParams,
  );

  return dataSource?.length === 0 && !loading ? (
    <Card
      style={{
        height: 'calc(100vh - 164px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: 8,
      }}
    >
      <AppNotFound searchWithDefaultValues={searchWithDefaultValues} />
    </Card>
  ) : (
    <>
      <Row gutter={[0, 0]} className={styles.cart_content}>
        {loading && <AppLoader />}
        <Col
          xs={24}
          style={{
            height: 'calc(100vh - 196px)',
            overflow: dataSource?.length > 0 ? 'auto' : 'unset',
          }}
        >
          <StyledCollapsePanel
            backgroundColor={background}
            backgroundImage={backgroundImage}
          >
            <AppCollapse
              className={'cart_content_collapse'}
              accordion
              ghost
              collapsible="header"
              expandIconPosition="end"
              activeKey={activePanel}
              items={items}
              onChange={(e) => {
                setActivePanel(e[0]);
              }}
            />
          </StyledCollapsePanel>
        </Col>
      </Row>
    </>
  );
};
export default CartContent;
