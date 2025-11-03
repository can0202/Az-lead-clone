import { ActionType } from 'shared/constants/AppVariables';
import AppModalV3 from 'components/molecules/AppModalV3';
import useViewportHeight from 'hook/useViewportHeight';

import useWorkFlowModal from './useWorkFlowModal';
import WorkFlowAddAndUpdate from '../WorkFlowAddAndUpdate';
import WorkFlowDetail from '../WorkFlowDetail';
import useResize from 'hook/useResize';

type PropsTypes = {
  info: any;
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
  handleClose?: () => void;
  zIndex?: number;
};
const WorkFlowModal = (props: PropsTypes) => {
  const { info, isOpen, setIsOpen } = props;
  const viewPort = useViewportHeight();
  const isMobile = useResize(767);
  const {
    modalProps,
    form,
    dataSource,
    setDataSource,
    handleCheckFormData,
    handleClose,
    handleSubmit,
  } = useWorkFlowModal(info, setIsOpen);

  const renderViewComponent = () => {
    const { type, record } = info;

    switch (type) {
      case ActionType.ADD: {
        return (
          <WorkFlowAddAndUpdate
            workflowCode={''}
            form={form}
            setIsOpen={setIsOpen}
            dataSource={dataSource}
            setDataSource={setDataSource}
            handleFieldsChange={handleCheckFormData}
          />
        );
      }
      case ActionType.EDIT: {
        return (
          <WorkFlowAddAndUpdate
            workflowCode={record?.code}
            form={form}
            setIsOpen={setIsOpen}
            dataSource={dataSource}
            setDataSource={setDataSource}
            handleFieldsChange={handleCheckFormData}
          />
        );
      }
      case ActionType.VIEW: {
        return <WorkFlowDetail record={record} />;
      }
      default:
        return <></>;
    }
  };
  return (
    <AppModalV3
      open={isOpen}
      onOk={handleSubmit}
      onCancel={handleClose}
      onClosable={handleClose}
      width={720}
      styles={{
        body: {
          // minHeight: info?.type === ActionType.VIEW
          //     ? `${viewPort - 300}px`
          //     : 'calc(-314px + 100vh)',
          height: isMobile ? `${viewPort - 300}px` : 'calc(-500px + 100vh)',
          overflow: info?.type === ActionType.VIEW ? 'hidden' : 'auto',
        },
      }}
      {...modalProps}
    >
      {renderViewComponent()}
    </AppModalV3>
  );
};

export default WorkFlowModal;
