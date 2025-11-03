import { memo } from 'react';

import MergeCheckboxTable from '../../MergeCheckboxTable';
import useStep4 from './useStep4';

type PropsTypes = {
  current: number;
  customerCode: Array<any>;
  tblLabels: Array<any>;
  tblEntries: Array<any>;
  dataSource: Array<any>;
  setDataSource: (dataSource: Array<any>) => void;
};
const Step4 = (props: PropsTypes) => {
  const { current, tblLabels, tblEntries, dataSource, setDataSource } = props;
  const { loading, columns, handleSave } = useStep4(
    current,
    tblLabels,
    tblEntries,
    dataSource,
    setDataSource,
  );
  return (
    <>
      <MergeCheckboxTable
        loading={loading}
        columns={columns}
        dataSource={dataSource}
        setDataSource={setDataSource}
        handleSave={handleSave}
      />
    </>
  );
};
export default memo(Step4);
