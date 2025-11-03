import React, { useEffect, forwardRef } from 'react';
import { Input } from 'antd';
import { InputProps } from 'antd/lib';
import clsx from 'clsx';
import type { InputRef } from 'antd';
import './styles.scss';

type InputCustomProps = Omit<InputProps, 'type'> & {
  type: 'text' | 'password';
};

const AppInput = forwardRef<InputRef, InputCustomProps>((props, ref) => {
  const { type, defaultValue, disabled } = props;
  return type == 'text' ? (
    <Input
      allowClear
      defaultValue={defaultValue}
      disabled={disabled}
      className={clsx('app_input', props.className)}
      autoComplete="none"
      maxLength={255}
      ref={ref}
      {...props}
    />
  ) : (
    <Input.Password {...props} className="app_input" ref={ref} />
  );
});

AppInput.displayName = 'AppInput';

export default AppInput;
