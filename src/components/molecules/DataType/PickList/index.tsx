import { Col, Row } from 'antd';
import { useIntl } from 'react-intl';

import AppCheckbox from 'components/atoms/AppCheckbox';
import AppFormItem from 'components/atoms/AppFormItem';
import useFormMessage from '@crema/utility/hooks/useFormMessage';
import { onGetPickLists } from 'redux/actions/PickList';
import AppSelectLoadMore from 'components/atoms/AppSelectLoadMore';
import IntlMessages from '@crema/utility/IntlMessages';
import AppTable from 'components/atoms/AppTable';
import AppTypo from 'components/atoms/AppTypo';

import usePickList from './usePickList';

type PropsTypes = {
  disabled: boolean;
  pickListCode: string;
  setPickListCode: (pickListCode: string) => void;
};
const PickListComponent = (props: PropsTypes) => {
  const { disabled, pickListCode, setPickListCode } = props;
  const { messages } = useIntl();
  const {
    formatRequiredLabelId: frl,
    formatRequiredMessageId: frm,
    formatSelectRequiredMessageId: fsrm,
  } = useFormMessage();
  const {
    loading,
    searchParams,
    setSearchParams,
    dataSource,
    columns,
    handleChoosePickList,
    total,
  } = usePickList(pickListCode, setPickListCode);
  return (
    <>
      <Row gutter={[16, 16]}>
        <Col span={24}>
          <AppFormItem
            name={'configPickList'}
            label={frl('common.list')}
            rules={[
              {
                required: true,
                message: fsrm('common.list'),
              },
            ]}
          >
            <AppSelectLoadMore
              disabled={disabled}
              searchParams={searchParams}
              onGetOptions={onGetPickLists}
              placeholder={messages['common.listHint'] as string}
              onChange={handleChoosePickList}
            />
          </AppFormItem>
        </Col>
        <Col span={24}>
          <AppFormItem name={'isRequired'} valuePropName="checked">
            <AppCheckbox disabled={disabled}>
              <IntlMessages id={'common.required'} />
            </AppCheckbox>
          </AppFormItem>
          <AppFormItem name={'isMultiChoice'} valuePropName="checked">
            <AppCheckbox disabled={disabled}>
              <IntlMessages id={'common.acceptMultiChoice'} />
            </AppCheckbox>
          </AppFormItem>
        </Col>
        {pickListCode && (
          <Col span={24}>
            <AppTable
              isShowTitle={false}
              loading={loading}
              total={total}
              pagination={false}
              columns={columns}
              dataSource={dataSource}
              scroll={{ y: 'calc(100vh - 710px)' }}
              leftToolbarAppend={
                <AppTypo variant="p-md-med">Chi tiết danh sách</AppTypo>
              }
              showResult={false}
              isPagination={false}
              // pageSize={10000}
            />
          </Col>
        )}
      </Row>
    </>
  );
};
export default PickListComponent;
