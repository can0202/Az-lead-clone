import { Col, Row, Tooltip } from 'antd';
import { useIntl } from 'react-intl';
import Image from 'next/image';

import AppForm from 'components/atoms/AppForm';
import AppFormItem from 'components/atoms/AppFormItem';
import AppPopConfirm, {
  FilterButtonProps,
} from 'components/atoms/AppPopConfirm';
import AppSearch from 'components/atoms/AppSearch';
import IntlMessages from '@crema/utility/IntlMessages';
import AppSelectAll from 'components/atoms/AppSelectAll';
import AppSelectLoadMore from 'components/atoms/AppSelectLoadMore';
import AppRangePicker from 'components/atoms/AppRangePicker';
import { onSearchEmployeesDetail } from 'redux/actions/Employees';
import { onGetTags } from 'redux/actions/Tag';
import AppSelect from 'components/atoms/AppSelect';
import AppText from 'components/atoms/AppText';
import AppCheckbox from 'components/atoms/AppCheckbox';
import InfoIcon from 'assets/icon/info.svg';
import OptionEmployeeRender from 'components/molecules/OptionEmployeeRender';

import useFunc from './useFunc';
type CustomerFilterProps = {
  handleChangeSearchParams: (params: any) => void;
};
const CustomerFilter = (props: CustomerFilterProps) => {
  const { handleChangeSearchParams } = props;

  const {
    form,
    defaultValues,
    openPop,
    setOpenPop,
    handleConfirmPop,
    handleCancelPop,
    handleChangeSelect,

    stickyOptions,
    customerGroupOptions,
    customerStatusOptions,
    customerResourcesOptions,

    staffInChargesSearchParams,
    createBySearchParams,
    tagsSearchParams,

    isNotication,
    draftAddressOptions,
    addressDisabled,
    handleChangeProvince,
    handleChangeDistrict,

    lableDisabled,
    handleChangeLabelCheckbox,
  } = useFunc(handleChangeSearchParams);
  const { messages } = useIntl();

  return (
    <>
      <AppPopConfirm
        openPop={openPop}
        setOpenPop={setOpenPop}
        placement="bottomRight"
        title={<IntlMessages id="common.filter" />}
        overlayClassName="customer-pop-filter"
        description={
          <>
            <AppForm form={form}>
              <Row gutter={[8, 8]} align={'middle'}>
                <Col xs={24} md={12}>
                  <AppFormItem
                    name="searchText"
                    label={messages['common.search'] as string}
                  >
                    <AppSearch
                      placeholder={
                        messages['common.customerSearchHint'] as string
                      }
                    />
                  </AppFormItem>
                </Col>
                <Col xs={24} md={12}>
                  <AppFormItem
                    name="customerGroup"
                    label={messages['common.customerGroup'] as string}
                  >
                    <AppSelectAll
                      mode="multiple"
                      form={form}
                      fieldName="customerGroup"
                      options={customerGroupOptions}
                      placeholder={
                        messages['common.customerGroupHint'] as string
                      }
                      initialValues={defaultValues?.customerGroup}
                    />
                  </AppFormItem>
                </Col>
                <Col xs={24} md={12}>
                  <AppFormItem
                    name="customerSource"
                    label={messages['common.customerSource'] as string}
                  >
                    <AppSelectAll
                      form={form}
                      mode="multiple"
                      fieldName="customerSource"
                      options={customerResourcesOptions}
                      placeholder={
                        messages['common.customerSourceHint'] as string
                      }
                      initialValues={defaultValues?.customerSource}
                    />
                  </AppFormItem>
                </Col>
                <Col xs={24} md={12}>
                  <AppFormItem
                    name="createdBy"
                    label={messages['common.creator'] as string}
                  >
                    <AppSelectLoadMore
                      searchParams={createBySearchParams}
                      onGetOptions={onSearchEmployeesDetail}
                      placeholder={messages['common.creatorHint'] as string}
                      mode="multiple"
                      optionRender={(option) => (
                        <OptionEmployeeRender option={option} isFilter={true} />
                      )}
                      onChange={(e, option) => {
                        handleChangeSelect(e, option, 'createdBy');
                      }}
                      defaultValue={defaultValues?.createdBy}
                    />
                  </AppFormItem>
                </Col>
                <Col xs={24} md={12}>
                  <AppFormItem
                    name="staffInCharges"
                    label={messages['common.staffInCharge'] as string}
                    fullWidth={true}
                  >
                    <AppSelectLoadMore
                      disabled={lableDisabled?.staffInCharges}
                      searchParams={staffInChargesSearchParams}
                      onGetOptions={onSearchEmployeesDetail}
                      placeholder={
                        messages['common.staffInChargeHint'] as string
                      }
                      mode="multiple"
                      optionRender={(option) => (
                        <OptionEmployeeRender option={option} isFilter={true} />
                      )}
                      onChange={(e, option) => {
                        handleChangeSelect(e, option, 'staffInCharges');
                      }}
                      defaultValue={
                        defaultValues?.staffInCharges == -1
                          ? []
                          : defaultValues?.staffInCharges
                      }
                    />
                  </AppFormItem>
                </Col>
                <Col xs={24} md={12}>
                  <AppFormItem
                    name="dateOfBirthTime"
                    label={messages['common.dateOfBirth'] as string}
                  >
                    <AppRangePicker
                      placeholder={['dd/mm/yyyy', 'dd/mm/yyyy']}
                      // allowEmpty={[true, true]}
                    />
                  </AppFormItem>
                </Col>
                <Col xs={24} md={12}>
                  <AppFormItem
                    name="fromBirthDayTime"
                    label={messages['common.birthDay'] as string}
                  >
                    <AppRangePicker
                      format={'DD/MM'}
                      placeholder={['dd/mm', 'dd/mm']}
                      popupClassName="hidden_year"
                      // allowEmpty={[true, true]}
                    />
                  </AppFormItem>
                </Col>
                <Col xs={24} md={12}>
                  <AppFormItem
                    name={'province'}
                    label={messages['common.province'] as string}
                    // label={
                    //   <Row justify={'space-between'} style={{ width: '100%' }}>
                    //     <Col>
                    //       <Row gutter={[4, 4]} align="middle">
                    //         <Col>
                    //           <AppText strong>
                    //             {messages['common.province'] as string}
                    //           </AppText>
                    //         </Col>
                    //         <Col
                    //           style={{ display: 'flex', alignItems: 'center' }}
                    //         >
                    //           <Tooltip
                    //             overlayClassName="filter-ant-tooltip"
                    //             title={'Lọc theo thông tin địa chỉ thường trú'}
                    //           >
                    //             <Image
                    //               src={InfoIcon}
                    //               alt="info"
                    //               style={{
                    //                 cursor: 'pointer',
                    //                 width: '18px',
                    //               }}
                    //             />
                    //           </Tooltip>
                    //         </Col>
                    //       </Row>
                    //     </Col>

                    //     <Col style={{ textAlign: 'right', marginRight: -16 }}>
                    //       <AppCheckbox
                    //         style={{ fontWeight: 400 }}
                    //         checked={lableDisabled?.province}
                    //         onChange={(e) =>
                    //           handleChangeLabelCheckbox(e, 'province')
                    //         }
                    //       >
                    //         <IntlMessages id={'common.notYetUpdated'} />
                    //       </AppCheckbox>
                    //     </Col>
                    //   </Row>
                    // }
                    fullWidth={true}
                  >
                    <AppSelect
                      disabled={lableDisabled?.province}
                      options={draftAddressOptions?.province}
                      onChange={(e, option) => handleChangeProvince(e, option)}
                      placeholder="Chọn Tỉnh/Thành phố"
                    />
                  </AppFormItem>
                </Col>
                <Col xs={24} md={12}>
                  <AppFormItem name={'district'} label={'Quận/huyện'}>
                    <AppSelect
                      disabled={addressDisabled?.district}
                      options={draftAddressOptions?.district}
                      onChange={(e, option) => handleChangeDistrict(e, option)}
                      placeholder="Chọn Quận/huyện"
                    />
                  </AppFormItem>
                </Col>
                <Col xs={24} md={12}>
                  <AppFormItem name={'wards'} label={'Phường/xã'}>
                    <AppSelect
                      disabled={addressDisabled?.wards}
                      options={draftAddressOptions?.wards}
                      placeholder="Chọn Phường/xã"
                    />
                  </AppFormItem>
                </Col>
                <Col xs={24} md={12}>
                  <AppFormItem
                    name="status"
                    label={messages['common.status'] as string}
                  >
                    <AppSelectAll
                      form={form}
                      mode="multiple"
                      fieldName="status"
                      options={customerStatusOptions}
                      placeholder={messages['common.statusHint'] as string}
                      initialValues={defaultValues?.status}
                    />
                  </AppFormItem>
                </Col>
                <Col xs={24} md={12}>
                  <AppFormItem
                    name="tags"
                    label={messages['common.tags'] as string}
                    fullWidth={true}
                  >
                    <AppSelectLoadMore
                      mode="multiple"
                      disabled={lableDisabled?.tags}
                      searchParams={tagsSearchParams}
                      onGetOptions={onGetTags}
                      placeholder={messages['common.tagsHint'] as string}
                      onChange={(e, option) => {
                        handleChangeSelect(e, option, 'tags');
                      }}
                      defaultValue={
                        defaultValues?.tags == -1 ? [] : defaultValues?.tags
                      }
                    />
                  </AppFormItem>
                </Col>
                <Col xs={24} md={12}>
                  <AppFormItem
                    name="stickies"
                    label={messages['common.stickiesStatus'] as string}
                  >
                    <AppSelectAll
                      form={form}
                      mode="multiple"
                      fieldName="stickies"
                      options={stickyOptions}
                      placeholder={
                        messages['common.stickiesStatusHint'] as string
                      }
                      initialValues={defaultValues?.stickies}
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
        buttonProps={FilterButtonProps}
      />
    </>
  );
};
export default CustomerFilter;
