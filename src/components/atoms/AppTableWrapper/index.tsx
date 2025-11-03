import styles from './index.module.scss';
const AppTableWrapper = (props: any) => {
  return <div className={styles.app_table_wrapper}>{props.children}</div>;
};

export default AppTableWrapper;
