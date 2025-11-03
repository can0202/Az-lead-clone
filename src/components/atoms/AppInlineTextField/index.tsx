'use client';
import { token } from '@atlaskit/tokens';

import {
  InlineEditableTextfield,
  InlineEditableTextfieldProps,
} from '@atlaskit/inline-edit';

import styles from './style.module.scss';
const AppInlineTextField = (props: InlineEditableTextfieldProps) => {
  return (
    <div
      className={styles.app_inline_wrapper}
      // style={{
      //   padding: `${token('space.100', '8px')} ${token(
      //     'space.100',
      //     '8px',
      //   )} ${token('space.600', '48px')}`,
      // }}
    >
      <InlineEditableTextfield {...props} />
    </div>
  );
};

export default AppInlineTextField;
