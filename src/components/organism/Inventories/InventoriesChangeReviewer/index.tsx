import { Space } from 'antd';
import { useEffect, useState } from 'react';
import { FormInstance } from 'antd/lib';
import { useIntl } from 'react-intl';

import AppForm from 'components/atoms/AppForm';
import AppParagraph from 'components/atoms/AppPharagraph';
import AppSelectLoadMore from 'components/atoms/AppSelectLoadMore';
import { onSearchEmployeesDetail } from 'redux/actions/Employees';
import { pageSize } from 'shared/constants/AppConst';
import { EmployeeStatus } from 'shared/constants/AppStatus';
import { LeftDepartment } from 'types/models/Employee';
import OptionEmployeeRender from 'components/molecules/OptionEmployeeRender';
import useFormMessage from '@crema/utility/hooks/useFormMessage';
import AppFormItem from 'components/atoms/AppFormItem';
import { AppModalProps } from 'components/molecules/AppModalV3';

type PropsTypes = {
  form: FormInstance;
  record: any;
  handleChangeModalProps(data: AppModalProps): void;
};

const InventoriesChangeReviewer = (props: PropsTypes) => {
  const { form, record, handleChangeModalProps } = props;
  const { formatRequiredLabelId: frl, formatRequiredMessageId: frm } =
    useFormMessage();
  const { messages } = useIntl();
  const [defaultValue, setDefaultValue] = useState<any>([]);
  const [searchParams, setSearchParams] = useState<any>({
    page: 1,
    pageSize: pageSize.LOAD_MORE,
    status: [
      EmployeeStatus.ACTIVE,
      EmployeeStatus.ON_LEAVE,
      EmployeeStatus.MATERNITY_LEAVE,
      EmployeeStatus.SUSPENDED,
    ],
    leftDepartment: LeftDepartment.STILL_WORK,
    isLoadMore: true,
    isAlphabet: true,
    viewMode: true,
    isHasPermissionApproval: true,
  });
  useEffect(() => {
    const approvalBy = record?.approvalBy;
    const employee = approvalBy
      ? {
          value: approvalBy?.code,
          label: approvalBy?.name,
        }
      : null;

    setDefaultValue(employee ? [employee] : []);
    form.setFieldsValue({
      employeeCode: employee?.value,
    });
  }, [record]);
  return (
    <AppForm form={form}>
      <Space direction="vertical" size={24} style={{ width: '100%' }}>
        <AppParagraph>
          Bạn có chắc chắn muốn thay đổi người duyệt sản phẩm
          <strong>{` ${record?.productCode} ${record?.name ? ' - ' + record?.name : ''} `}</strong>
          không?
        </AppParagraph>
        <AppFormItem
          name={'employeeCode'}
          label={frl('common.newReviewer')}
          rules={[
            {
              required: true,
              message: frm('common.newReviewer'),
            },
          ]}
        >
          <AppSelectLoadMore
            onChange={(value) => {
              handleChangeModalProps({
                disabled: !value,
              });
            }}
            placeholder={messages['common.newReviewerHint'] as string}
            searchParams={searchParams}
            onGetOptions={onSearchEmployeesDetail}
            optionRender={(option) => <OptionEmployeeRender option={option} />}
            defaultValue={defaultValue}
          />
        </AppFormItem>
      </Space>
    </AppForm>
  );
};

export default InventoriesChangeReviewer;
