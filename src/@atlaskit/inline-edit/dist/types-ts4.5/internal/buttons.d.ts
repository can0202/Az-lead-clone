/// <reference types="react" />
/** @jsxRuntime classic */
/** @jsx jsx */
import { jsx } from '@emotion/react';
interface ButtonsProp {
    confirmButtonLabel: string;
    cancelButtonLabel: string;
    onMouseDown: () => void;
    onCancelClick: (event: React.MouseEvent<HTMLElement>) => void;
}
declare const Buttons: ({ confirmButtonLabel, cancelButtonLabel, onMouseDown, onCancelClick, }: ButtonsProp) => jsx.JSX.Element;
export default Buttons;
