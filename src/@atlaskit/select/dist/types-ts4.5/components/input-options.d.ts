/// <reference types="react" />
/** @jsxRuntime classic */
/** @jsx jsx */
import { jsx } from '@emotion/react';
import { OptionProps, OptionType } from '../types';
export declare const CheckboxOption: <OptionT extends OptionType>(props: OptionProps<OptionT, true>) => JSX.Element;
export declare const RadioOption: <OptionT extends OptionType>(props: OptionProps<OptionT, false>) => jsx.JSX.Element;
