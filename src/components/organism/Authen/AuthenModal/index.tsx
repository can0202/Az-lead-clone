import { ActionType } from 'shared/constants/AppVariables';
import AppModalV3 from 'components/molecules/AppModalV3';

import useFunc from './useFunc';
import AuthenAddAndUpdate from '../AuthenAddAndUpdate';
import AuthenViewDetail from '../AuthenViewDetail';

type PropsTypes = {
  info: any;
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
  handleClose?: () => void;
  zIndex?: number;
};
const AuthenModal = (props: PropsTypes) => {
  const { info, isOpen, setIsOpen } = props;

  const { form, modalProps, handleFieldsChange } = useFunc(info, setIsOpen);

  const renderViewComponent = () => {
    const { type, record } = info;
    switch (type) {
      case ActionType.ADD: {
        return (
          <AuthenAddAndUpdate
            form={form}
            handleFieldsChange={handleFieldsChange}
          />
        );
      }
      case ActionType.EDIT: {
        return (
          <AuthenAddAndUpdate
            form={form}
            handleFieldsChange={handleFieldsChange}
          />
        );
      }
      case ActionType.VIEW: {
        return <AuthenViewDetail record={record} />;
      }
      default:
        return <></>;
    }
  };

  return (
    <>
      <AppModalV3
        {...modalProps}
        open={isOpen}
        width={720}
        styles={{
          body: {
            height: info?.type === ActionType.VIEW ? 'auto' : 302,
          },
        }}
      >
        {renderViewComponent()}
      </AppModalV3>
    </>
  );
};

export default AuthenModal;
