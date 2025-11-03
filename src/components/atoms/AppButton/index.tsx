import React from 'react';
import { Button } from 'antd';
import clsx from 'clsx';
import { ButtonProps } from 'antd/lib';

import './styles.scss';

export type ButtonCustomProps = Omit<ButtonProps, 'type'> & {
  type?: 'link' | 'text' | 'default' | 'primary' | 'dashed';
  fullwidth?: boolean;
  htmlType?: 'button' | 'submit' | 'reset';
  onClick?: (e?: React.MouseEvent<HTMLElement, MouseEvent>) => void;
};

const AppButton = (props: ButtonCustomProps) => {
  const {
    type,
    disabled,
    loading,
    ghost,
    href,
    icon,
    onClick,
    children,
    htmlType,
    fullwidth,
  } = props;
  return (
    <Button
      {...props}
      type={type}
      className={clsx(
        {
          [type]: true,
          ['disabled']: disabled,
          ['ghost']: ghost,
          ['fullwidth']: fullwidth,
        },
        props.className,
      )}
      disabled={disabled}
      loading={loading}
      ghost={ghost}
      href={href}
      icon={icon}
      onClick={onClick}
      htmlType={htmlType}
    >
      {children}
    </Button>
  );
};

export default AppButton;
