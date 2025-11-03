import {
  Dispatch,
  SetStateAction,
  useCallback,
  useEffect,
  useState,
} from 'react';
import { useIntl } from 'react-intl';
import { useDispatch } from 'react-redux';
import { Checkbox, Col, FormInstance, Row, Tooltip } from 'antd';

import { onGetAllPropertyList } from 'redux/actions/Property';
import { ActionType } from 'shared/constants/AppVariables';
import { onGetFormDetail } from 'redux/actions/Form';
import useFormMessage from '@crema/utility/hooks/useFormMessage';
import IntlMessages from '@crema/utility/IntlMessages';
import AppForm from 'components/atoms/AppForm';
import AppFormItem from 'components/atoms/AppFormItem';
import AppInput from 'components/atoms/AppInput';
import AppText from 'components/atoms/AppText';
import AppTextArea from 'components/atoms/AppTextArea';
import AppTable from 'components/atoms/AppTable';
import AppLoader from '@crema/components/AppLoader';
import AppDndContext, { DndRow } from 'components/molecules/AppDndContext';
import AppActionContainer from 'components/atoms/AppActionContainer';
import { pageSize } from 'shared/constants/AppConst';
import AppTypo from 'components/atoms/AppTypo';
import AppButton from 'components/atoms/AppButton';
import useViewportHeight from 'hook/useViewportHeight';

import ChoosePropertyModal from '../ChoosePropertyModal';

type FormAddAndUpdateProps = {
  info: any;
  isInUse: boolean;
  form: FormInstance;
  handleSubmit: () => void;
  handleCheckFormData: () => void;
  propertySelectedRows: Array<any>;
  setPropertySelectedRows: Dispatch<SetStateAction<Array<any>>>;
};
const FormAddAndUpdate = (props: FormAddAndUpdateProps) => {
  const {
    info,
    form,
    isInUse,
    handleSubmit,
    handleCheckFormData,
    propertySelectedRows,
    setPropertySelectedRows,
  } = props;

  const { messages } = useIntl();
  const { formatRequiredLabelId: frl, formatRequiredMessageId: frm } =
    useFormMessage();
  const viewPort = useViewportHeight();

  const dispatch = useDispatch();
  const type: ActionType = info?.type;
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [topConfigProperties, setTopConfigProperties] = useState<Array<any>>(
    [],
  );
  const [bottomConfigProperties, setBottomConfigProperties] = useState<
    Array<any>
  >([]);

  const columns: any = [
    {
      title: 'STT',
      dataIndex: 'index',
      key: 'sort',
      align: 'center',
      width: 50,
    },
    {
      index: 'code',
      title: <IntlMessages id="common.propertyCode" />,
      width: 120,
      dataIndex: 'code',
      render: (_: any, record: any) => {
        return (
          <Tooltip title={record?.code}>
            <AppText ellipsis>{record?.code}</AppText>
          </Tooltip>
        );
      },
    },
    {
      index: '2',
      title: <IntlMessages id="common.propertyName" />,
      width: 200,
      dataIndex: 'name',
      ellipsis: {
        showTitle: false,
      },
      render: (_: any, record: any) => {
        return (
          <Tooltip title={record?.name}>
            <AppText ellipsis>{record?.name}</AppText>
          </Tooltip>
        );
      },
    },
    {
      index: '3',
      title: <IntlMessages id="common.dataType" />,
      dataIndex: 'type',
      width: 120,
      ellipsis: {
        showTitle: false,
      },
      render: (_: any, record: any) => {
        return (
          <Tooltip title={record?.configDataType?.name ?? 'Không có thông tin'}>
            <AppText ellipsis>{record?.configDataType?.name ?? '-'}</AppText>
          </Tooltip>
        );
      },
    },
    {
      index: '4',
      title: <IntlMessages id="common.advancedFilterConditions" />,
      dataIndex: 'isAllowDynamicSearch',
      width: 160,
      render: (_: any, record: any) => {
        const isAllowDynamicSearch = record?.isAllowDynamicSearch;
        const isEnabledDynamicSearch = record?.isEnabledDynamicSearch;
        return (
          <Checkbox
            disabled={!isAllowDynamicSearch}
            checked={isEnabledDynamicSearch}
            onClick={() => {
              setPropertySelectedRows((pre: any) => {
                return pre.map((item) => {
                  if (item?.code === record?.code) {
                    return {
                      ...item,
                      isEnabledDynamicSearch: !item?.isEnabledDynamicSearch,
                    };
                  }
                  return item;
                });
              });
            }}
          />
        );
      },
    },
  ];

  if (type == ActionType.EDIT) {
    columns.push({
      index: 'action',
      fixed: 'right',
      width: 100,
      align: 'center',
      title: <IntlMessages id="common.action" />,
      dataIndex: 'action',
      render: (_: any, record: any) => {
        return (
          <AppActionContainer
            variant="delete"
            disabled={record?.isInvisible || isInUse}
            onClick={() => {
              if (record?.isInvisible || isInUse) return;
              setPropertySelectedRows((prevRows) =>
                prevRows
                  .filter(({ code }) => code !== record?.code)
                  .map((item, index) => ({ ...item, index: index + 1 })),
              );
            }}
          />
        );
      },
    });
  }

  const fetchSystemProperties = async () => {
    try {
      setLoading(true);
      const { record, type } = info;
      let dataSource = [];
      const formCode = record?.code;

      const processProperties = (properties = []) => {
        const topProperties = properties.filter(
          (item) => item?.contentSort === 1,
        );
        const bottomProperties = properties.filter(
          (item) => item?.contentSort === 3,
        );
        setTopConfigProperties(topProperties);
        setBottomConfigProperties(bottomProperties);
        return properties;
      };

      if (type === ActionType.ADD) {
        const searchParams = {
          searchText: '',
          dataTypeCode: null,
          isSystem: '2',
          isInvisible: true,
        };
        const res: any = await dispatch(onGetAllPropertyList(searchParams));
        dataSource = processProperties(res || []);
      }

      if (type === ActionType.EDIT) {
        const res: any = await dispatch(onGetFormDetail(formCode, true));
        const { configProperties = [], name, description } = res;
        dataSource = processProperties(configProperties);
        form.setFieldsValue({ name, description });
      }

      dataSource = dataSource.map((item, index) => ({
        ...item,
        id: item?.code,
        key: item?.code || index,
        index: index + 1,
        disabled: !!(item?.isInvisible || isInUse),
        isSortable: !(item?.isInvisible || isInUse),
      }));

      setPropertySelectedRows(dataSource);
    } catch (error) {
      console.error('Error fetching system properties:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmitChoosePropertyModal = useCallback(
    async (selectedRows: Array<any>): Promise<void> => {
      const dataSource: Array<any> = [];
      const data = [
        ...topConfigProperties,
        ...selectedRows,
        ...bottomConfigProperties,
      ];
      data.map((item: any, index: number) => {
        dataSource.push({
          ...item,
          id: item?.code,
          index: index + 1,
          key: item?.code ? item?.code : index,
        });
      });
      setPropertySelectedRows(dataSource);
      setOpen(false);
    },
    [topConfigProperties, bottomConfigProperties],
  );

  const handleCloseChoosePropertyModal = useCallback(() => {
    setOpen(false);
  }, []);

  useEffect(() => {
    fetchSystemProperties();
  }, [info]);

  if (loading) return <AppLoader />;
  return (
    <>
      <ChoosePropertyModal
        isOpen={open}
        setIsOpen={setOpen}
        handleSubmit={handleSubmitChoosePropertyModal}
        handleClose={handleCloseChoosePropertyModal}
        propertySelectedRows={propertySelectedRows?.filter(
          (item) => !item?.isInvisible,
        )}
      />

      <AppForm
        hidden={loading}
        form={form}
        onFieldsChange={handleCheckFormData}
        onFinish={handleSubmit}
      >
        <Row gutter={[16, 16]} style={{ marginBottom: 24 }}>
          <Col xs={24}>
            <AppFormItem
              name={'name'}
              label={frl('common.formName')}
              rules={[
                {
                  required: true,
                  message: frm('common.formName'),
                },
              ]}
            >
              <AppInput
                type="text"
                placeholder={messages['common.formNameHint'] as string}
                maxLength={150}
              />
            </AppFormItem>
          </Col>
          <Col xs={24}>
            <AppFormItem
              name={'description'}
              label={messages['common.description'] as string}
            >
              <AppTextArea
                rows={5}
                placeholder={messages['common.descriptionHint'] as string}
                maxLength={1000}
                disabled={isInUse}
              />
            </AppFormItem>
          </Col>
        </Row>
        <AppDndContext
          dataSource={propertySelectedRows}
          setDataSource={setPropertySelectedRows}
        >
          <AppTable
            total={propertySelectedRows?.length} // Hide pagination
            loading={loading}
            columns={columns}
            showResult={false}
            dataSource={propertySelectedRows}
            pageSize={pageSize.DEFAULT}
            isPagination={false}
            isFullScreen={false}
            scroll={{ x: 1000, y: `${viewPort - 700}px` }}
            leftToolbarAppend={
              <AppTypo variant="p-md-med">
                <IntlMessages id="common.detailInfomation" />
              </AppTypo>
            }
            rightToolbarAppend={
              info?.type !== ActionType.VIEW &&
              info?.record?.usedStatus?.code !== '2' && (
                <AppButton
                  type="primary"
                  onClick={() => {
                    setOpen(true);
                  }}
                  style={{ width: 'auto' }}
                >
                  Thêm mới
                </AppButton>
              )
            }
            components={{
              body: {
                row: DndRow,
              },
            }}
          />
        </AppDndContext>
      </AppForm>
    </>
  );
};

export default FormAddAndUpdate;
