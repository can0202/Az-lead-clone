import { useIntl } from 'react-intl';

import AppTitleLable from 'components/atoms/AppTitleLable';
import AppModalV3 from 'components/molecules/AppModalV3';

import useFunc from './useFunc';
import EditEmployeeInfoDetail from '../EditEmployeeInfoDetail';

type PropsTypes = {
  info: any;
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
  handleClose?: () => void;
  zIndex?: number;
};
const EmployeeUpdateModal = (props: PropsTypes) => {
  const { info, isOpen, setIsOpen } = props;
  const {
    modalProps,
    form,
    disabled,
    handleSubmit,
    handleFieldsChange,
    fileAttachments,
    setFileAttachments,
  } = useFunc(info, isOpen, setIsOpen);
  const { messages } = useIntl();

  return (
    <AppModalV3
      {...modalProps}
      title={
        <AppTitleLable
          title={'common.editInfor'}
          recordTitle={info?.record?.code}
        />
      }
      open={isOpen}
      okText={messages['common.save'] as string}
      cancelText={messages['common.cancel'] as string}
      onOk={handleSubmit}
      onCancel={() => {
        setIsOpen(false);
      }}
      onClosable={() => {
        setIsOpen(false);
      }}
      width={1200}
      styles={{ body: { height: 'calc(-290px + 100vh)' } }}
      disabled={disabled}
    >
      <EditEmployeeInfoDetail
        info={info}
        form={form}
        handleFieldsChange={handleFieldsChange}
        fileAttachments={fileAttachments}
        setFileAttachments={setFileAttachments}
      />
    </AppModalV3>
  );
};

export default EmployeeUpdateModal;
