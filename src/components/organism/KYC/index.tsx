import { useEffect, useState } from 'react';
import { Form } from 'antd';
import { CSSTransition, SwitchTransition } from 'react-transition-group';
import { useDispatch, useSelector } from 'react-redux';
import { AppState } from '@auth0/auth0-react';

import { createImageJson } from 'utils/FileHelper';
import { AttachmentType } from 'shared/constants/AppVariables';
import { saveState } from 'utils/LocalStore';
import { onGetEmployeeVerificationDetail } from 'redux/actions/Auth';
import { EmployeeStatus } from 'shared/constants/AppStatus';

import Guideline from './Guideline';
import VerifyAccount from './VerifyAccount';
import ApprovalStatus from './ApprovalStatus';

import './kyc.css';
import './styles.scss';

export const KYCSteps = {
  GUIDELINE: 'guideline',
  VERIFY: 'verify',
  APPROVAL: 'approval',
} as const;
export type IKYCSteps = (typeof KYCSteps)[keyof typeof KYCSteps];
const KYC = () => {
  const dispatch = useDispatch();
  const [form] = Form.useForm();
  const [step, setStep] = useState<IKYCSteps>();
  const { currentUser, authUserInfo } = useSelector<AppState, AppState['auth']>(
    ({ auth }) => auth,
  );
  const getStep = () => {
    if (
      currentUser &&
      currentUser?.isOnKyc &&
      (currentUser?.employeeStatus?.code === EmployeeStatus.PENDING_APPROVAL ||
        currentUser?.employeeStatus?.code ===
          EmployeeStatus.REJECTED_VERIFICATION)
    ) {
      return KYCSteps.APPROVAL;
    }
    return KYCSteps.GUIDELINE;
  };
  useEffect(() => {
    setStep(getStep());
  }, [currentUser, authUserInfo]);

  const fetchEmployeeVerificationDetail = async () => {
    const res: any = await dispatch(onGetEmployeeVerificationDetail());

    const files: Array<any> = res?.fileAttachments ?? [];
    if (files.length === 0) {
      localStorage.removeItem('capturedImage');
      localStorage.removeItem('capturedVideo');
      saveState('accountFileAttachments', {});
    } else {
      const fileAttachments: Array<any> = [];
      files?.map((item: any) => {
        const { id, fileName, type, mimeType, url, extention } = item;
        const typeUpload = type;
        const newFile = createImageJson(
          id,
          url,
          fileName,
          extention,
          typeUpload,
        );
        fileAttachments.push(newFile);
      });
      const EMPLOYEE_ID_CARD_BACK = fileAttachments.filter(
        (item: any) => item.typeUpload == AttachmentType.EMPLOYEE_ID_CARD_BACK,
      );
      const EMPLOYEE_ID_CARD_FRONT = fileAttachments.filter(
        (item: any) => item.typeUpload == AttachmentType.EMPLOYEE_ID_CARD_FRONT,
      );
      const EMPLOYEE_FACE_IMAGE = fileAttachments.filter(
        (item: any) => item.typeUpload == AttachmentType.EMPLOYEE_FACE_IMAGE,
      );
      const EMPLOYEE_FACE_VIDEO = fileAttachments.filter(
        (item: any) => item.typeUpload == AttachmentType.EMPLOYEE_FACE_VIDEO,
      );

      saveState('accountFileAttachments', {
        EMPLOYEE_ID_CARD_BACK: EMPLOYEE_ID_CARD_BACK,
        EMPLOYEE_ID_CARD_FRONT: EMPLOYEE_ID_CARD_FRONT,
        EMPLOYEE_FACE_IMAGE: EMPLOYEE_FACE_IMAGE,
        EMPLOYEE_FACE_VIDEO: EMPLOYEE_FACE_VIDEO,
      });
    }

    saveState('accountForm', {
      email: currentUser?.email,
      name: currentUser?.name,
      birthday: currentUser?.birthday,
      createdDatePersonalId: currentUser?.createdDatePersonalId,
      personalId: currentUser?.personalId,
    });
  };

  useEffect(() => {
    fetchEmployeeVerificationDetail();
  }, []);

  const renderContent = () => {
    switch (step) {
      case KYCSteps.GUIDELINE:
        return <Guideline setStep={setStep} />;
      case KYCSteps.VERIFY:
        return <VerifyAccount setStep={setStep} form={form} />;
      case KYCSteps.APPROVAL:
        return <ApprovalStatus setStep={setStep} />;
      default:
        return <></>;
    }
  };
  return (
    <SwitchTransition mode="out-in">
      <CSSTransition key={step} timeout={300} classNames="fade" unmountOnExit>
        <div>{renderContent()}</div>
      </CSSTransition>
    </SwitchTransition>
  );
};
export default KYC;
