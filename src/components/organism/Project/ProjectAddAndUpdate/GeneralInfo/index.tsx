import { Col, Row } from 'antd';
import React, { Dispatch } from 'react';
import { useIntl } from 'react-intl';
import dayjs from 'dayjs';

import useFormMessage from '@crema/utility/hooks/useFormMessage';
import IntlMessages from '@crema/utility/IntlMessages';
import AppDatePicker from 'components/atoms/AppDatePicker';
import AppFormItem from 'components/atoms/AppFormItem';
import AppInput from 'components/atoms/AppInput';
import AppSelectLoadMore from 'components/atoms/AppSelectLoadMore';
import AppText from 'components/atoms/AppText';
import { dateTimeFormat } from 'shared/constants/AppConst';
import Validators from 'shared/validators';
import CalendarImg from 'assets/icon/Calendar.png';
import { ActionType, AttachmentType } from 'shared/constants/AppVariables';
import AppTextArea from 'components/atoms/AppTextArea';
import UploadNote from 'components/molecules/UploadNote';
import { ProjectStatus } from 'shared/constants/AppStatus';
import FileUpload from 'components/molecules/FileUpload';
import { onSearchWorkflow } from 'redux/actions/Workflow';

import styles from '../style.module.scss';

type Props = {
  info: any;
  projectDetail: any;
  loading: boolean;
  searchParams: any;
  fileList: any;
  setFileList: (
    fileList: Array<any>,
  ) => Dispatch<React.SetStateAction<Array<any>>>;
};

const GeneralInfo = (props: Props) => {
  const { info, projectDetail, loading, searchParams, fileList, setFileList } =
    props;
  const { messages } = useIntl();
  const {
    formatRequiredLabelId: frl,
    formatRequiredMessageId: frm,
    formatSelectRequiredMessageId: fsrm,
  } = useFormMessage();

  const disabledDate = (current) => {
    return current && current < dayjs().startOf('day'); // Vô hiệu hóa ngày trước hôm nay
  };
  return (
    <Row gutter={[16, 24]} hidden={loading}>
      <Col xs={24}>
        <AppText strong>
          <IntlMessages id="common.generalInfomation" />
        </AppText>
      </Col>
      <Col xs={24}>
        <Row gutter={[12, 12]} style={{ margin: 0 }}>
          <Col xs={24} md={12}>
            <AppFormItem
              name={'name'}
              label={frl('common.nameProject')}
              rules={[
                { required: true, message: frm('common.nameProject') },
                {
                  validator: (_, v) => {
                    return Validators.Emoji(v);
                  },
                  message: 'Tên dự án không được chứa ký tự đặc biệt',
                },
              ]}
            >
              <AppInput
                type="text"
                placeholder={messages['common.nameProjectHint'] as string}
                maxLength={255}
              />
            </AppFormItem>
          </Col>
          <Col xs={24} md={12}>
            <AppFormItem
              name={'workflow'}
              label={frl('common.workflow')}
              rules={[{ required: true, message: frm('common.workflow') }]}
            >
              <AppSelectLoadMore
                disabled={
                  info?.type == ActionType.EDIT &&
                  projectDetail?.status?.code == ProjectStatus.IN_PROGRESS
                }
                searchParams={searchParams}
                onGetOptions={onSearchWorkflow}
                placeholder={messages['common.workflowHint'] as string}
              />
            </AppFormItem>
          </Col>
          <Col xs={24} md={12}>
            <AppFormItem
              name="startDate"
              label={frl('common.startDate')}
              rules={[{ required: true, message: frm('common.startDate') }]}
            >
              <AppDatePicker
                disabled={
                  info?.type == ActionType.EDIT &&
                  projectDetail?.status?.code == ProjectStatus.IN_PROGRESS
                }
                showTime
                format={dateTimeFormat[1]}
                style={{ width: '100%', height: '44px' }}
                placeholder={dateTimeFormat[1].toLocaleLowerCase()}
                suffixIcon={<img src={CalendarImg.src} alt="" />}
                showNow={false}
              />
            </AppFormItem>
          </Col>
          <Col xs={24} md={12}>
            <AppFormItem
              name="endDate"
              label={frl('common.endDate')}
              rules={[{ required: true, message: frm('common.endDate') }]}
            >
              <AppDatePicker
                showTime
                format={dateTimeFormat[1]}
                style={{ width: '100%', height: '44px' }}
                placeholder={dateTimeFormat[1].toLocaleLowerCase()}
                suffixIcon={<img src={CalendarImg.src} alt="" />}
                showNow={false}
                disabledDate={disabledDate}
              />
            </AppFormItem>
          </Col>
          <Col xs={24} className={styles.description}>
            <AppFormItem
              name={'description'}
              label={messages['common.description'] as string}
            >
              <AppTextArea
                placeholder={messages['common.descriptionHint'] as string}
                maxLength={1000}
              />
            </AppFormItem>
          </Col>
        </Row>
      </Col>

      <Col xs={24}>
        <UploadNote />
        <FileUpload
          fileList={fileList}
          setFileList={setFileList}
          attachmentType={AttachmentType.FILE_PROJECT}
          acceptDelete={false}
        />
      </Col>
    </Row>
  );
};

export default GeneralInfo;
