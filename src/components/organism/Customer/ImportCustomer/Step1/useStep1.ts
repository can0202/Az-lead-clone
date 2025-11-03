import { useState } from 'react';

import { onDownloadCustomerFormAttachment } from 'redux/actions/Files';

import { getDateTime } from '../../../../../helpers/DateHelper';

const useStep1 = () => {
  const [loading, setLoading] = useState(false);

  const handleExportExcel = async (): Promise<void> => {
    setLoading(true);
    const res: any = await onDownloadCustomerFormAttachment();
    if (res) {
      const url = window.URL.createObjectURL(new Blob([res.data]));
      const link = document.createElement('a');
      link.href = url;
      const filename = `Danh sách khách hàng_${getDateTime()}.xlsx`;
      link.setAttribute('download', `${filename}`);
      document.body.appendChild(link);
      link.click();
    }
    setLoading(false);
  };

  return {
    loading,
    handleExportExcel,
  };
};

export default useStep1;
