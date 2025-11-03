/* eslint-disable @next/next/no-img-element */
import { Col, Row, Tooltip } from 'antd';
import { memo, useEffect, useState } from 'react';
import { useIntl } from 'react-intl';
import { useDispatch } from 'react-redux';

import AppTypo from 'components/atoms/AppTypo';
import RecordInfo from 'components/molecules/RecordInfo';
import { pageSize } from 'shared/constants/AppConst';
import {
  onDownloadList,
  onGetExcelRecordsByKey,
} from 'redux/actions/Inventory';
import iconError from 'assets/icon/DangerCircle.svg';
import AppTable from 'components/atoms/AppTable';
import AppText from 'components/atoms/AppText';
import ObjectHelper from 'utils/ObjectHelper';
import { addLeadingZeros } from 'utils/FormUtils';

import styles from '../style.module.scss';
import { getCurrentTime } from '../../../../../helpers/DateHelper';

type PropsTypes = {
  current: number;
};
const Step2 = (props: PropsTypes) => {
  const { current } = props;
  const dispatch = useDispatch();
  const { messages } = useIntl();
  const [columns, setColumns] = useState<Array<any>>([]);
  const [dataSource, setDataSource] = useState<Array<any> | undefined>(
    undefined,
  );
  const [activeCard, setActiveCard] = useState<string | null>('total');
  const [isInitialRender, setIsInitialRender] = useState(true);
  const [searchWithDefaultValues, setSearchWithDefaultValues] = useState(true);
  const [excelRecordsInfo, setExcelRecordsInfo] = useState({
    total: 0,
    success: 0,
    duplicate: 0,
    error: 0,
  });

  const [loading, setLoading] = useState(true);
  const [total, setTotal] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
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
    if (current == 1) {
      const newSearchParams = {
        ...searchParams,
        page: 1,
      };
      setSearchParams(newSearchParams);
    }
  }, [current]);

  useEffect(() => {
    const fetchExcelRecordsByKey = async () => {
      const hasParams = ObjectHelper.isEmpty(searchParams, [
        'page',
        'pageSize',
      ]);
      setSearchWithDefaultValues(hasParams);
      setLoading(true);
      const res: any = await dispatch(onGetExcelRecordsByKey(searchParams));
      const excelRecordsInfo = res?.info || {};
      const { success, total, error, duplicate } = excelRecordsInfo;
      setExcelRecordsInfo(excelRecordsInfo);
      const tableInfo = res?.table || {};
      const totals = tableInfo?.total || 0;
      const tblLabels: Array<any> = tableInfo?.tblLabels || [];
      const currentPage = res?.table?.page;
      const columns: Array<any> = [
        {
          title: 'STT',
          dataIndex: 'index',
          render: (text, record) => {
            const index = record?.index;
            return (
              <div
                className={`ellipsis-text ${
                  record?.isCorrect === 'false' ||
                  record?.isDuplicate === 'true'
                    ? 'error'
                    : ''
                }`}
              >
                {index}
              </div>
            );
          },
          align: 'center',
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
      let dataSource: Array<any> = tableInfo?.tblEntries || [];
      dataSource = dataSource.map((item: any, index: any) => {
        const page = (currentPage - 1) * pageSize.DEFAULT + index + 1;
        return {
          ...item,
          key: index + 1,
          index: addLeadingZeros(
            page,
            page.toString().length + (1 - page.toString().length),
          ),
        };
      });
      setTotal(totals);
      setCurrentPage(currentPage);
      setDataSource(dataSource);
      setLoading(false);
      setIsInitialRender(false);
    };
    fetchExcelRecordsByKey();
  }, [searchParams]);

  const handleChangeSearchParam = (values: any) => {
    const hasParams = ObjectHelper.isEmpty(searchParams, ['page', 'pageSize']);
    setSearchWithDefaultValues(hasParams);
    const newSearchParams = {
      ...searchParams,
      ...values,
    };
    setSearchParams(newSearchParams);
  };

  const handleClick = async (type: any) => {
    const hasParams = ObjectHelper.isEmpty(searchParams, ['page', 'pageSize']);
    console.log('hasParams', hasParams);

    const newSearchParams = {
      ...searchParams,
      page: 1,
      type: type,
    };
    setSearchWithDefaultValues(hasParams);
    setSearchParams(newSearchParams);
    setActiveCard(type);
  };
  const handleDownload = async (type: any) => {
    const nameObj = {
      total: 'Danh sách SP tải lên' as string,
      success: 'Danh sách SP tải lên hợp lệ' as string,
      error: 'Danh sách SP tải lên không hợp lệ' as string,
      duplicate: 'Danh sách SP tải lên trùng lặp' as string,
    };
    const payload = {
      type: type,
    };
    const res: any = await onDownloadList(payload);
    if (res) {
      const date = getCurrentTime();
      const fileName = `${nameObj[type]}_${date}.xlsx`;
      const url = window.URL.createObjectURL(new Blob([res.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `${fileName}`);
      document.body.appendChild(link);
      link.click();
    }
  };

  return (
    <>
      <Row gutter={[0, 16]}>
        <Col xs={24}>
          <AppTypo variant="p-lg-semi">
            {messages['common.checkUploadData'] as string}
          </AppTypo>
        </Col>
        <Col xs={24}>
          <Row gutter={[16, 16]}>
            <Col xs={12} md={6}>
              <RecordInfo
                title={messages['common.totalNumberUpload'] as string}
                total={excelRecordsInfo?.total ?? 0}
                type="total"
                handleClick={() => handleClick('total')}
                handleDownload={handleDownload}
                activeCard={activeCard}
              />
            </Col>
            <Col xs={12} md={6}>
              <RecordInfo
                title={messages['common.validPropertyNumber'] as string}
                total={excelRecordsInfo?.success ?? 0}
                type="success"
                handleClick={() => handleClick('success')}
                handleDownload={handleDownload}
                activeCard={activeCard}
              />
            </Col>
            <Col xs={12} md={6}>
              <RecordInfo
                title={messages['common.invalidPropertyNumber'] as string}
                total={excelRecordsInfo?.error ?? 0}
                type="error"
                handleClick={() => handleClick('error')}
                handleDownload={handleDownload}
                activeCard={activeCard}
              />
            </Col>
            <Col xs={12} md={6}>
              <RecordInfo
                title={messages['common.duplicatePropertyNumber'] as string}
                total={excelRecordsInfo?.duplicate ?? 0}
                type="duplicate"
                handleClick={() => handleClick('duplicate')}
                handleDownload={handleDownload}
                activeCard={activeCard}
              />
            </Col>
          </Row>
        </Col>
        <Col xs={24} style={{ height: '100%' }}>
          <AppTable
            loading={loading}
            columns={columns}
            dataSource={dataSource}
            total={total}
            pageSize={pageSize.DEFAULT}
            current={currentPage}
            setCurrent={setCurrentPage}
            scroll={{ x: 'max-content', y: 'calc(-630px + 100vh)' }}
            handleChangePage={handleChangeSearchParam}
            className={styles.inventory_import_table}
            searchWithDefaultValues={searchWithDefaultValues}
          />
        </Col>
      </Row>
    </>
  );
};

export default memo(Step2);
