import { Button, Layout } from 'antd';
import styled from 'styled-components';

export const StyledMainHeaderBottom = styled.div`
  background: rgba(18, 17, 17, 0.3);
  backdrop-filter: blur(16px);
  padding: 9px 20px;

  @media screen and (max-width: ${({ theme }) => theme.breakpoints.md}px) {
    padding: 9px 16px;
  }

  & .left-header-bottom {
    flex-wrap: nowrap !important;
    align-items: center;
    overflow-x: auto;
    overflow-y: hidden;
    white-space: nowrap;

    &::-webkit-scrollbar {
      display: none;
    }
  }

  & .filter_button,
  & .ant-select {
    height: 38px !important;
    width: 100%;
    background: transparent !important;
    padding: 0 !important;

    &:hover,
    &:focus-visible,
    &:focus,
    &-focused {
      outline: none;
      box-shadow: none;
    }
  }

  & .filter_button {
    justify-content: flex-start;
    p,
    span {
      // width: 100%;
      text-align: left;
    }
  }

  & .ant-select-selector,
  & .ant-select-selection-wrap,
  & .ant-select-selection-search {
    background: transparent !important;
    color: #fff;
    border: none !important;
    cursor: pointer !important;

    &:hover,
    &:focus-visible,
    &:focus,
    &:focus-within {
      outline: none !important;
      box-shadow: none !important;
      border: none !important;
    }
  }

  & .ant-select-selector {
    input {
      cursor: pointer !important;
    }
  }
`;
