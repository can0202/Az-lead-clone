import { Col, Row, Tooltip } from 'antd';
import { useEffect, useState } from 'react';
import { useIntl } from 'react-intl';
import { useDispatch } from 'react-redux';

import { pageSize } from 'shared/constants/AppConst';
import RecordInfo from 'components/molecules/RecordInfo';
import AppTypo from 'components/atoms/AppTypo';
import iconError from 'assets/icon/DangerCircle.svg';
import {
  onDownloadReviewFile,
  onGetExcelRecordsByKey,
} from 'redux/actions/Customer';
import { AppModalProps } from 'components/molecules/AppModalV3';
import AppText from 'components/atoms/AppText';
import AppTable from 'components/atoms/AppTable';
import { addLeadingZeros } from 'utils/FormUtils';

import styles from '../style.module.scss';
import { getCurrentTime } from '../../../../../helpers/DateHelper';

type PropsTypes = {
  handleChangeModalProps: (value: AppModalProps) => void;
};
const Step2 = (props: PropsTypes) => {
  const { handleChangeModalProps } = props;
  const dispatch = useDispatch();
  const { messages } = useIntl();
  const [columns, setColumns] = useState<Array<any>>([]);
  const [dataSource, setDataSource] = useState<Array<any> | undefined>(
    undefined,
  );
  const [isInitialRender, setIsInitialRender] = useState(true);
  const [excelRecordsInfo, setExcelRecordsInfo] = useState({
    total: 0,
    success: 0,
    duplicate: 0,
    error: 0,
  });

  const [loading, setLoading] = useState(true);
  const [total, setTotal] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [activeCard, setActiveCard] = useState<string | null>('total');
  const [searchParams, setSearchParams] = useState<{
    page: number;
    pageSize: number;
    key: string;
    type: string;
  }>({
    page: currentPage,
    pageSize: pageSize.DEFAULT,
    key: '',
    type: '',
  });

  useEffect(() => {
    const fetchExcelRecordsByKey = async () => {
      setLoading(true);
      const res: any = await dispatch(onGetExcelRecordsByKey(searchParams));
      const excelRecordsInfo = res?.info || {};
      const { success, total, error, duplicate } = excelRecordsInfo;
      handleChangeModalProps({ disabled: false });
      setExcelRecordsInfo(excelRecordsInfo);
      const tableInfo = res?.table || {};
      const totals = tableInfo?.total || 0;
      const tblLabels: Array<any> = tableInfo?.tblLabels || [];
      const currentPage = res?.table?.page;
      if (isInitialRender) {
        const columns: Array<any> = [
          {
            title: 'STT',
            dataIndex: 'index',
            key: 'index',
            align: 'center',
            render: (text, record) => {
              const index =
                (currentPage - 1) * pageSize.DEFAULT + Number(record.index) + 1;
              return <span>{index.toString()}</span>;
            },
            width: 80,
          },
        ];

        tblLabels.map((item: any, index: any) => {
          columns.push({
            index: index,
            title: item?.name,
            dataIndex: item?.code,
            key: item?.code,
            width: 150,
            ellipsis: {
              showTitle: false,
            },
            render: (text, record) => {
              return (
                <Tooltip title={text}>
                  <div
                    className={`ellipsis-text ${
                      record?.isCorrect === 'false' ||
                      record?.isDuplicate === 'true'
                        ? 'error'
                        : ''
                    }`}
                  >
                    {text}
                  </div>
                </Tooltip>
              );
            },
          });
        });
        if (total != success) {
          columns.push({
            title: 'Thông tin',
            dataIndex: 'errMessage',
            key: 'operation',
            width: 100,
            fixed: 'right',
            align: 'center',
            render: (text, record) => {
              return (
                <>
                  {(record?.isCorrect === 'false' ||
                    record?.isDuplicate === 'true') && (
                    <Tooltip title={text}>
                      <Tooltip title={text}>
                        <AppText>
                          <img
                            src={iconError.src}
                            alt=""
                            style={{ cursor: 'pointer' }}
                          />
                        </AppText>
                      </Tooltip>
                    </Tooltip>
                  )}
                </>
              );
            },
          });
        }
        setColumns(columns);
      }
      let dataSource: Array<any> = tableInfo?.tblEntries || [];
      dataSource = dataSource.map((item: any, index: number) => {
        return {
          ...item,
          key: index,
        };
      });
      setTotal(totals);
      setDataSource(dataSource);
      setLoading(false);
      setIsInitialRender(false);
    };
    fetchExcelRecordsByKey();
  }, [searchParams]);

  const handleChangeSearchParam = (values: any) => {
    const newSearchParams = {
      ...searchParams,
      ...values,
    };
    setSearchParams(newSearchParams);
  };

  const handleClick = async (type: any) => {
    const newSearchParams = {
      ...searchParams,
      page: 1,
      type: type,
    };
    setSearchParams(newSearchParams);
    setActiveCard(type);
  };

  const handleDownload = async (type: any) => {
    const payload = {
      type: type,
    };
    const res: any = await onDownloadReviewFile(payload);
    if (res) {
      const date = getCurrentTime();
      const fileName = `Danh sách khách hàng tải lên thất bại_${date}.xlsx`;
      const url = window.URL.createObjectURL(new Blob([res.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `${fileName}`);
      document.body.appendChild(link);
      link.click();
    }
  };

  return (
    <div>
      <Row gutter={[16, 16]}>
        <Col xs={24}>
          <AppTypo variant="p-lg-semi">
            {messages['common.checkUploadData'] as string}
          </AppTypo>
        </Col>
        <Col xs={12} md={6}>
          <RecordInfo
            title={messages['common.totalNumberUpload'] as string}
            total={excelRecordsInfo?.total ?? 0}
            type="total"
            handleClick={() => handleClick('total')}
            activeCard={activeCard}
            handleDownload={handleDownload}
          />
        </Col>
        <Col xs={12} md={6}>
          <RecordInfo
            title={messages['common.validDataNumber'] as string}
            total={excelRecordsInfo?.success ?? 0}
            type="success"
            handleClick={() => handleClick('success')}
            activeCard={activeCard}
            handleDownload={handleDownload}
          />
        </Col>
        <Col xs={12} md={6}>
          <RecordInfo
            title={messages['common.invalidDataNumber'] as string}
            total={excelRecordsInfo?.error ?? 0}
            type="error"
            handleClick={() => handleClick('error')}
            activeCard={activeCard}
            handleDownload={handleDownload}
          />
        </Col>
        <Col xs={12} md={6}>
          <RecordInfo
            title={messages['common.dulicateDataNumber'] as string}
            total={excelRecordsInfo?.duplicate ?? 0}
            type="duplicate"
            handleClick={() => handleClick('duplicate')}
            activeCard={activeCard}
            handleDownload={handleDownload}
          />
        </Col>
        <Col xs={24}>
          <AppTable
            style={{ marginTop: 0 }}
            loading={loading}
            columns={columns}
            dataSource={dataSource}
            total={total}
            pageSize={pageSize.DEFAULT}
            current={currentPage}
            setCurrent={setCurrentPage}
            scroll={{ y: 'calc(100vh - 550px)' }}
            handleChangePage={handleChangeSearchParam}
            className={styles.inventory_import_table}
          />
        </Col>
      </Row>
    </div>
  );
};

export default Step2;
