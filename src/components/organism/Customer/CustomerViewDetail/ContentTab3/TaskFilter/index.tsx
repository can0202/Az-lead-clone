import React, { memo } from 'react';
import { useIntl } from 'react-intl';
import { Col, Row } from 'antd';

import AppPopConfirm, {
  OnlyIconFilterButtonProps,
} from 'components/atoms/AppPopConfirm';
import IntlMessages from '@crema/utility/IntlMessages';
import AppForm from 'components/atoms/AppForm';
import AppFormItem from 'components/atoms/AppFormItem';
import AppSearch from 'components/atoms/AppSearch';
import { onSearchEmployeesDetail } from 'redux/actions/Employees';
import CalendarImg from 'assets/icon/Calendar.png';
import { dateTimeFormat } from 'shared/constants/AppConst';
import AppSelectLoadMore from 'components/atoms/AppSelectLoadMore';
import AppRangePicker from 'components/atoms/AppRangePicker';
import OptionEmployeeRender from 'components/molecules/OptionEmployeeRender';

import useTaskFilter from './useTaskFilter';

type PropsTypes = {
  handleChangeSearchParams: (params: any, hasParams?: boolean) => void;
};
const TaskFilter = (props: PropsTypes) => {
  const { handleChangeSearchParams } = props;
  const {
    form,
    openPop,
    setOpenPop,
    handleConfirmPop,
    handleCancelPop,
    assigneesSearchParams,
    setAssigneesSearchParams,
    handleChangeSelect,
    defaultValues,
    isNotication,
  } = useTaskFilter(handleChangeSearchParams);
  const { messages } = useIntl();
  return (
    <AppPopConfirm
      openPop={openPop}
      setOpenPop={setOpenPop}
      placement="bottomRight"
      title={<IntlMessages id="common.filter" />}
      description={
        <>
          <AppForm form={form}>
            <Row gutter={[10, 10]}>
              <Col xs={24}>
                <AppFormItem
                  name="searchText"
                  label={messages['common.search'] as string}
                >
                  <AppSearch
                    placeholder={messages['common.taskSearchHint'] as string}
                  />
                </AppFormItem>
              </Col>
              <Col xs={24}>
                <AppFormItem
                  name="assignees"
                  label={<IntlMessages id="common.assignees" />}
                >
                  <AppSelectLoadMore
                    mode="multiple"
                    searchParams={assigneesSearchParams}
                    onGetOptions={onSearchEmployeesDetail}
                    placeholder={messages['common.assigneesHint'] as string}
                    defaultValue={defaultValues?.assignees}
                    onChange={(e, option) => {
                      handleChangeSelect(e, option, 'assignees');
                    }}
                    optionRender={(option) => (
                      <OptionEmployeeRender option={option} isFilter={true} />
                    )}
                  />
                </AppFormItem>
              </Col>
              <Col xs={24}>
                <AppFormItem
                  name="time"
                  label={messages['common.time'] as string}
                >
                  <AppRangePicker
                    format={dateTimeFormat[0]}
                    suffixIcon={<img src={CalendarImg.src} alt="" />}
                    placeholder={[
                      dateTimeFormat[0].toString().toLowerCase(),
                      dateTimeFormat[0].toString().toLowerCase(),
                    ]}
                    showNow={false}
                  />
                </AppFormItem>
              </Col>
            </Row>
          </AppForm>
        </>
      }
      icon={''}
      okText={'Áp dụng'}
      cancelText="Đặt lại"
      onConfirm={handleConfirmPop}
      onCancel={handleCancelPop}
      isNotication={isNotication}
      buttonProps={OnlyIconFilterButtonProps}
    />
  );
};

export default memo(TaskFilter);
