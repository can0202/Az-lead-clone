import { Col, FormInstance, Row } from 'antd';
import { useEffect, useState } from 'react';
import { useIntl } from 'react-intl';

import AppFormItem from 'components/atoms/AppFormItem';
import AppInput from 'components/atoms/AppInput';
import AppTextArea from 'components/atoms/AppTextArea';
import AppForm from 'components/atoms/AppForm';
import useFormMessage from '@crema/utility/hooks/useFormMessage';
import Validators from 'shared/validators';
import { AppModalProps } from 'components/molecules/AppModalV3';
import AppSelectLoadMore from 'components/atoms/AppSelectLoadMore';
import { onGetRoles } from 'redux/actions/Roles';
import { onGetPositionDetail } from 'redux/actions/Position';
import { getOptionsByValues } from 'utils/ObjectHelper';
import AppLoader from '@crema/components/AppLoader';

import useFunc from './useFunc';

type PropsType = {
  form: FormInstance;
  record: any;
  handleChangeModalProps: (props: AppModalProps) => void;
};

const PositionAddAndUpdate = (props: PropsType) => {
  const { form, record, handleChangeModalProps } = props;
  const { messages } = useIntl();
  const [loading, setLoading] = useState(false);
  const { formatRequiredLabelId: frl, formatRequiredMessageId: frm } =
    useFormMessage();
  const [rolesOptions, setRolesOptions] = useState<Array<any>>([]);

  const fetchPositionDetail = async (code: string) => {
    setLoading(true);
    const res: any = await onGetPositionDetail(code);
    const roles = res?.roles || [];
    const roleCodes = roles.map((role: any) => role.code);
    form.setFieldsValue({
      name: res?.name,
      description: res?.description,
      roles: roleCodes,
    });
    const options = getOptionsByValues(roles);
    setRolesOptions(options);
    setLoading(false);
  };

  useEffect(() => {
    if (record) {
      const code = record?.code;
      fetchPositionDetail(code);
    } else {
      form.resetFields();
    }
  }, [record]);

  const { searchParams, handleFieldsChange } = useFunc(
    form,
    handleChangeModalProps,
  );

  if (loading) return <AppLoader />;

  return (
    <>
      <AppForm form={form} onFieldsChange={handleFieldsChange}>
        <Row gutter={[16, 16]}>
          <Col xs={24}>
            <AppFormItem
              label={frl('common.positionName')}
              name="name"
              rules={[
                { required: true, message: frm('common.positionName') },
                {
                  validator: (_, v) => {
                    return Validators.Emoji(v);
                  },
                  message: 'Tên chức danh không được chứa ký tự đặc biệt',
                },
              ]}
              normalize={(value) => value.trimStart()}
            >
              <AppInput
                type="text"
                placeholder={messages['common.positionNameHint'] as string}
                maxLength={255}
              />
            </AppFormItem>
          </Col>
          <Col xs={24}>
            <AppFormItem
              label={frl('common.permissionGroup')}
              name="roles"
              rules={[
                { required: true, message: frm('common.permissionGroup') },
              ]}
            >
              <AppSelectLoadMore
                mode="multiple"
                placeholder={messages['common.permissionGroupHint'] as string}
                onGetOptions={onGetRoles}
                searchParams={searchParams}
                defaultValue={rolesOptions}
              />
            </AppFormItem>
          </Col>
          <Col xs={24}>
            <AppFormItem
              label={messages['common.description'] as string}
              name="description"
            >
              <AppTextArea
                rows={5}
                placeholder={messages['common.descriptionHint'] as string}
              />
            </AppFormItem>
          </Col>
        </Row>
      </AppForm>
    </>
  );
};

export default PositionAddAndUpdate;
