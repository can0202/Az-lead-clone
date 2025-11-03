import React from 'react';
import { Slider } from 'antd';
import type { SliderSingleProps } from 'antd';

import styles from './style.module.scss';
type AppSliderProps = {
  range?: boolean;
  defaultValue?: [number, number];
  min?: number;
  max?: number;
  step?: number;
  disabled?: boolean;
};

const AppSlider = (props: AppSliderProps | SliderSingleProps) => {
  const { range, defaultValue, min, max, step, disabled } = props;

  return (
    // <Slider
    //   range={range}
    //   defaultValue={defaultValue}
    //   min={min}
    //   max={max}
    //   step={step}
    //   disabled={disabled}
    //   className={styles.slider_app}
    //   {...props}
    // />
    <></>
  );
};

export default AppSlider;
