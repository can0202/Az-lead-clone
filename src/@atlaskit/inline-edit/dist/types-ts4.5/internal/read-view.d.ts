/** @jsxRuntime classic */
/** @jsx jsx */
import React from 'react';
import { jsx } from '@emotion/react';
interface ReadViewProps {
    editButtonLabel: string;
    onEditRequested: () => void;
    postReadViewClick: () => void;
    editButtonRef: React.RefObject<HTMLButtonElement>;
    readViewFitContainerWidth?: boolean;
    readView: () => React.ReactNode;
}
declare const ReadView: ({ editButtonLabel, onEditRequested, postReadViewClick, editButtonRef, readViewFitContainerWidth, readView, }: ReadViewProps) => jsx.JSX.Element;
export default ReadView;
