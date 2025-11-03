import AppTag from 'components/atoms/AppTag';

import styles from './index.module.scss';
const TagInventoriesRender = (props: any) => {
  const { label, value, closable, onClose } = props;
  const onPreventMouseDown = (event: React.MouseEvent<HTMLSpanElement>) => {
    event.preventDefault();
    event.stopPropagation();
  };
  return (
    <AppTag
      className={styles.tag_inventories_render}
      color={'rgba(0, 0, 0, 0.06)'}
      onMouseDown={onPreventMouseDown}
      closable={closable}
      onClose={onClose}
      style={{ marginInlineEnd: 4, color: '#121111' }}
    >
      {label || value}
    </AppTag>
  );
};

export default TagInventoriesRender;
