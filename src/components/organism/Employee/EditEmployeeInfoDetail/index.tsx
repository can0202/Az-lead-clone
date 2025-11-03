import React, { memo, useEffect, useState } from 'react';
import { Col, Row } from 'antd';
import { useIntl } from 'react-intl';
import { AppState } from '@auth0/auth0-react';
import { useDispatch, useSelector } from 'react-redux';
import dayjs from 'dayjs';
import { RangePickerProps } from 'antd/es/date-picker';
import { FormInstance } from 'antd/lib';

import AppForm from 'components/atoms/AppForm';
import AppFormItem from 'components/atoms/AppFormItem';
import AppInput from 'components/atoms/AppInput';
import useFormMessage from '@crema/utility/hooks/useFormMessage';
import AppSelect from 'components/atoms/AppSelect';
import AddressForm from 'components/molecules/AddressForm';
import Validators from 'shared/validators';
import AppDatePicker from 'components/atoms/AppDatePicker';
import UploadNote from 'components/molecules/UploadNote';
import {
  onDeleteAvatarUser,
  onGetEmployeeDetail,
} from 'redux/actions/Employees';
import { onGetCurrentUser } from 'redux/actions/Auth';
import { getOptionsByValues } from 'utils/ObjectHelper';
import { createImageJson } from 'utils/FileHelper';
import { AttachmentType } from 'shared/constants/AppVariables';
import { onUploadFile } from 'redux/actions/UploadCommon';
import { dateTimeFormat } from 'shared/constants/AppConst';
import AppLoader from '@crema/components/AppLoader';
import AppUploadAvatar from 'components/molecules/AppUploadAvatar';
import FileUpload from 'components/molecules/FileUpload';

import PositionDetailTable from '../PositionDetailTable';
import styles from './style.module.scss';

type PropsTypes = {
  info: any;
  form: FormInstance;
  handleFieldsChange: () => void;
  fileAttachments: Array<any>;
  setFileAttachments: (fileAttachments: Array<any>) => void;
};

const EditEmployeeInfoDetail = (props: PropsTypes) => {
  const {
    info,
    form,
    handleFieldsChange,
    fileAttachments,
    setFileAttachments,
  } = props;
  const dispatch = useDispatch();
  const { categories } = useSelector<AppState, AppState['category']>(
    ({ category }) => category,
  );
  const [loading, setLoading] = useState(false);
  const [avatar, setAvatar] = useState<any>();
  const [employee, setEmployee] = useState<any>({});
  const [labourContract, setLabourContract] = useState<
    Array<{ label: string; value: string }>
  >([]);
  const [genderOptions, setGenderOptions] = useState<Array<any>>([]);
  const [workSpacesDatasource, setWorkSpacesDatasource] = useState<Array<any>>(
    [],
  );

  const fetchEmployeeDetails = async (employeeCode: string) => {
    if (!employeeCode) return;
    setLoading(true);
    const res: any = await dispatch(onGetEmployeeDetail(employeeCode));
    const department: Array<any> = res?.department?.map(
      (item: any) => item?.code,
    );
    const position: Array<any> = res?.position?.map((item: any) => item?.code);
    const workSpaces: Array<any> = res?.workSpaces ?? [];
    const workSpacesDatasource = workSpaces?.map(
      (item: any, index: number) => ({
        key: index + 1,
        department: item?.department
          ? { label: item?.department?.name, value: item?.department?.code }
          : null,
        position: item?.position
          ? { label: item?.position?.name, value: item?.position?.code }
          : null,
      }),
    );
    let fileAttachments: Array<any> = res?.fileAttachments || [];
    fileAttachments = fileAttachments?.map((item) => {
      return createImageJson(
        item.id,
        item.url,
        item.fileName,
        item.extension,
        item.type,
      );
    });

    const avatar = fileAttachments?.find(
      (item) => item.typeUpload == AttachmentType.AVATAR_EMPLOYEE,
    );
    const fileList = fileAttachments?.filter(
      (item) => item.typeUpload != AttachmentType.AVATAR_EMPLOYEE,
    );

    form.setFieldsValue({
      avatar: avatar ? [avatar] : [],
      username: res?.userName || '',
      name: res?.name ? res?.name : '',
      phone: res?.phone ? res?.phone : '',
      email: res?.email ? res?.email : '',
      gender: res?.gender ? res?.gender?.code : undefined,
      birthday: res?.birthday
        ? dayjs(res?.birthday, dateTimeFormat[0])
        : undefined,
      department: department && department.length > 0 ? department : undefined,
      province: res?.province?.code ? res?.province?.code : undefined,
      district: res?.district?.code ? res?.district?.code : undefined,
      wards: res?.wards?.code ? res?.wards?.code : undefined,
      street: res?.street ? res?.street : '',
      labourContract: res?.labourContract?.code
        ? res?.labourContract?.code
        : undefined,
      position: position && position.length > 0 ? position : undefined,
      workSpacesDatasource: workSpacesDatasource,
    });
    setAvatar(avatar?.url);
    setFileAttachments(fileList);
    setWorkSpacesDatasource(workSpacesDatasource);
    setEmployee(res);
    setLoading(false);
  };

  useEffect(() => {
    if (info) {
      const employeeCode = info?.record?.code;
      fetchEmployeeDetails(employeeCode);
    }
  }, [info]);

  useEffect(() => {
    form.setFieldsValue({ workSpacesDatasource: workSpacesDatasource });
  }, [workSpacesDatasource]);

  const onUploadAvatar = async (item: any) => {
    if (item) {
      const image = item;
      const type = AttachmentType.AVATAR_EMPLOYEE;
      const res: any = await dispatch(onUploadFile(image, type));
      if (res) {
        const { id, url, fileName, extention, type } = res;
        const newFile = createImageJson(id, url, fileName, extention, type);
        setAvatar(url);
        form.setFieldsValue({ avatar: [newFile] });
        if (employee?.isNeedRefresh) {
          await dispatch(onGetCurrentUser()); // Sau này cần kiểm tra xem có phải chính nó không rồi mới gọi
        }
      }
    }
  };

  const handleDeleteAvatar = async () => {
    const res: any = await dispatch(onDeleteAvatarUser());
    if (res) {
      const { id, url } = res;
      setAvatar(url);
      await dispatch(onGetCurrentUser());
    }
  };

  useEffect(() => {
    if (categories) {
      const genderOptions: Array<any> = getOptionsByValues(
        categories?.genderShopCat || [],
      );
      setGenderOptions(genderOptions);
      const labourContract: Array<any> = getOptionsByValues(
        categories?.labourContractEmployeeShopCat || [],
      );
      setLabourContract(labourContract);
    }
  }, [categories]);

  const { messages } = useIntl();
  const { formatRequiredLabelId: frl, formatRequiredMessageId: frm } =
    useFormMessage();

  const disabledDate: RangePickerProps['disabledDate'] = (current) => {
    // Can not select days before today and today
    return current && current > dayjs().endOf('day');
  };

  return (
    <>
      {loading && <AppLoader />}
      <AppForm form={form} onFieldsChange={handleFieldsChange} hidden={loading}>
        <Row gutter={[0, 24]}>
          <Col xs={24} className={styles.col_upload}>
            <AppFormItem name="avatar" hidden />
            <AppUploadAvatar
              avatar={avatar}
              onUploadAvatar={onUploadAvatar}
              name={employee?.name}
              isShowDelete={true}
              onDeleteAvatar={handleDeleteAvatar}
            />
          </Col>
          <Col xs={24}>
            <Row gutter={[16, 16]}>
              <Col xs={24} md={8}>
                <AppFormItem
                  name="name"
                  label={frl('common.fullName')}
                  rules={[{ required: true, message: frm('common.fullName') }]}
                >
                  <AppInput
                    type="text"
                    placeholder={messages['common.fullNameHint'] as string}
                    maxLength={255}
                  />
                </AppFormItem>
              </Col>
              <Col xs={24} md={8}>
                <AppFormItem
                  name="username"
                  label={frl('common.username')}
                  rules={[{ required: true, message: frm('common.username') }]}
                >
                  <AppInput
                    disabled
                    type="text"
                    placeholder={messages['common.fullNameHint'] as string}
                    maxLength={255}
                  />
                </AppFormItem>
              </Col>
              <Col xs={24} md={8}>
                <AppFormItem
                  name="phone"
                  label={messages['common.phone'] as string}
                  rules={[
                    {
                      validator: (_, v) => Validators.PhoneNumber(v),
                      message: messages['validator.phone'] as string,
                    },
                  ]}
                >
                  <AppInput
                    // Theo nghiệp vụ ngày 17/09. Không cho chỉnh sửa SĐT
                    // disabled
                    allowClear
                    type="text"
                    placeholder={messages['common.phoneHint'] as string}
                    maxLength={15}
                  />
                </AppFormItem>
              </Col>
              <Col xs={24} md={8}>
                <AppFormItem
                  name="email"
                  label={messages['common.email'] as string}
                  rules={[
                    {
                      validator: (_, v) => {
                        if (v) return Validators.Email(v);
                      },
                      message: messages['validator.email'] as string,
                    },
                  ]}
                >
                  <AppInput
                    type="text"
                    placeholder={messages['common.emailHint'] as string}
                    maxLength={100}
                  />
                </AppFormItem>
              </Col>
              <Col xs={24} md={8}>
                <AppFormItem
                  name="gender"
                  label={messages['common.gender'] as string}
                >
                  <AppSelect
                    options={genderOptions}
                    placeholder={messages['common.genderHint'] as string}
                  />
                </AppFormItem>
              </Col>
              <Col xs={24} md={8}>
                <AppFormItem
                  name="birthday"
                  label={messages['common.dateOfBirth'] as string}
                >
                  <AppDatePicker disabledDate={disabledDate} />
                </AppFormItem>
              </Col>
              <Col xs={24} md={8}>
                <AppFormItem
                  name="labourContract"
                  label={messages['common.labourContract'] as string}
                >
                  <AppSelect
                    options={labourContract}
                    placeholder={
                      messages['common.labourContractHint'] as string
                    }
                  />
                </AppFormItem>
              </Col>
              <AddressForm
                showStreet={true}
                xs={24}
                md={8}
                dataSource={employee}
                form={form}
              />
            </Row>
          </Col>
          <Col xs={24}>
            <UploadNote />
            <FileUpload
              attachmentType={AttachmentType.FILE_EMPLOYEE}
              fileList={fileAttachments}
              setFileList={setFileAttachments}
              acceptDelete={false}
            />
          </Col>
          <Col xs={24} style={{ height: '100%' }}>
            <PositionDetailTable
              form={form}
              dataSource={workSpacesDatasource}
              setDataSource={setWorkSpacesDatasource}
            />
          </Col>
          <Col xs={24} md={12} hidden>
            <AppFormItem hidden name="workSpacesDatasource" />
          </Col>
        </Row>
      </AppForm>
    </>
  );
};

export default memo(EditEmployeeInfoDetail);
