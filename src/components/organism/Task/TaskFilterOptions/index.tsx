import { Col, Row } from 'antd';
import { useIntl } from 'react-intl';

import AppFormItem from 'components/atoms/AppFormItem';
import AppPopConfirm from 'components/atoms/AppPopConfirm';
import AppForm from 'components/atoms/AppForm';
import IntlMessages from '@crema/utility/IntlMessages';
import AppSelect from 'components/atoms/AppSelect';
import AppDatePicker from 'components/atoms/AppDatePicker';
import { dateTimeFormat } from 'shared/constants/AppConst';
import useFormMessage from '@crema/utility/hooks/useFormMessage';
import AppControlAction from 'components/atoms/AppControlAction';

import useTaskFilter from './useTaskFilter';
type TaskFilterProps = {
  handleChangeSearchParams: (params: any) => void;
};
const TaskFilterOptions = (props: TaskFilterProps) => {
  const { handleChangeSearchParams } = props;
  const {
    buttonText,
    form,
    timeOptions,
    isChooseTime,
    openPop,
    setOpenPop,
    handleConfirmPop,
    handleCancelPop,
    handleChangeSelect,
  } = useTaskFilter(handleChangeSearchParams);
  const { messages } = useIntl();
  const {
    formatRequiredLabelId: frl,
    formatRequiredMessageId: frm,
    formatSelectRequiredMessageId: fsrm,
  } = useFormMessage();
  return (
    <AppPopConfirm
      openPop={openPop}
      setOpenPop={setOpenPop}
      placement="bottomLeft"
      title={<IntlMessages id="common.time" />}
      description={
        <>
          <AppForm form={form}>
            <Row gutter={[16, 16]}>
              <Col xs={24}>
                <AppFormItem name="taskDateFilter">
                  <AppSelect
                    allowClear={false}
                    options={timeOptions}
                    onChange={handleChangeSelect}
                    placeholder={messages['common.timeHint'] as string}
                  />
                </AppFormItem>
              </Col>
              {isChooseTime && (
                <Col xs={24}>
                  <Row gutter={[16, 16]}>
                    <Col xs={12}>
                      <AppFormItem
                        name="fromDate"
                        label={frl('common.startDate')}
                        rules={[
                          { required: true, message: frm('common.endDate') },
                        ]}
                      >
                        <AppDatePicker
                          format={dateTimeFormat[0]}
                          placeholder={dateTimeFormat[0].toLowerCase()}
                        />
                      </AppFormItem>
                    </Col>
                    <Col xs={12}>
                      <AppFormItem
                        name="toDate"
                        label={frl('common.endDate')}
                        rules={[
                          { required: true, message: frm('common.endDate') },
                        ]}
                      >
                        <AppDatePicker
                          format={dateTimeFormat[0]}
                          placeholder={dateTimeFormat[0].toLowerCase()}
                        />
                      </AppFormItem>
                    </Col>
                  </Row>
                </Col>
              )}
            </Row>
          </AppForm>
        </>
      }
      icon=""
      okText={'Áp dụng'}
      cancelText="Đặt lại"
      onConfirm={handleConfirmPop}
      onCancel={handleCancelPop}
      buttonProps={{
        type: 'default',
        icon: (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="20"
            height="20"
            viewBox="0 0 20 20"
            fill="none"
          >
            <path
              fill-rule="evenodd"
              clip-rule="evenodd"
              d="M10.0003 2.29199C5.74313 2.29199 2.29199 5.74313 2.29199 10.0003C2.29199 14.2575 5.74313 17.7087 10.0003 17.7087C14.2575 17.7087 17.7087 14.2575 17.7087 10.0003C17.7087 5.74313 14.2575 2.29199 10.0003 2.29199ZM1.04199 10.0003C1.04199 5.05277 5.05277 1.04199 10.0003 1.04199C14.9479 1.04199 18.9587 5.05277 18.9587 10.0003C18.9587 14.9479 14.9479 18.9587 10.0003 18.9587C5.05277 18.9587 1.04199 14.9479 1.04199 10.0003ZM10.0003 6.04199C10.3455 6.04199 10.6253 6.32181 10.6253 6.66699V9.74144L12.5256 11.6417C12.7697 11.8858 12.7697 12.2815 12.5256 12.5256C12.2815 12.7697 11.8858 12.7697 11.6417 12.5256L9.55838 10.4423C9.44117 10.3251 9.37533 10.1661 9.37533 10.0003V6.66699C9.37533 6.32181 9.65515 6.04199 10.0003 6.04199Z"
              fill="#FCFCFC"
            />
          </svg>
        ),
        suffix: (
          <svg
            width="18"
            height="14"
            viewBox="0 0 18 14"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              fill-rule="evenodd"
              clip-rule="evenodd"
              d="M4.58385 4.96529C4.7411 4.78183 5.01729 4.76059 5.20074 4.91783L8.99936 8.17379L12.798 4.91783C12.9814 4.76059 13.2576 4.78183 13.4149 4.96529C13.5721 5.14874 13.5509 5.42494 13.3674 5.58218L9.28408 9.08218C9.12024 9.22262 8.87847 9.22262 8.71464 9.08218L4.6313 5.58218C4.44785 5.42494 4.4266 5.14874 4.58385 4.96529Z"
              fill="#FCFCFC"
            />
          </svg>
        ),
        children: (
          <p
            style={{ marginBottom: 0 }}
            title={buttonText ?? (messages['common.time'] as string)}
          >
            {buttonText ?? (messages['common.time'] as string)}
          </p>
        ),
      }}
    />
  );
};
export default TaskFilterOptions;
