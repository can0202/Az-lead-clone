import { ActionType } from 'shared/constants/AppVariables';
import AppModalV3 from 'components/molecules/AppModalV3';
import useResize from 'hook/useResize';
import useViewportHeight from 'hook/useViewportHeight';

import useProjectModal from './useProjectModal';
import ProjectAddAndUpdate from '../ProjectAddAndUpdate';
import ProjectDetail from '../ProjectDetail';

type PropsTypes = {
  info: any;
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
  handleClose?: () => void;
  zIndex?: number;
};
const ProjectModal = (props: PropsTypes) => {
  const { info, isOpen, setIsOpen } = props;
  const isMobile = useResize(767);
  const viewPort = useViewportHeight();
  const {
    modalProps,
    form,
    dataSource,
    setDataSource,
    handleCheckFormData,
    fileList,
    setFileList,
    handleSubmit,
  } = useProjectModal(info, isOpen, setIsOpen);

  const renderViewComponent = () => {
    const { type } = info;
    switch (type) {
      case ActionType.ADD: {
        return (
          <ProjectAddAndUpdate
            projectCode={info?.record?.code}
            info={info}
            form={form}
            dataSource={dataSource}
            setDataSource={setDataSource}
            setIsOpen={setIsOpen}
            handleFieldsChange={handleCheckFormData}
            fileList={fileList}
            setFileList={setFileList}
          />
        );
      }
      case ActionType.EDIT: {
        return (
          <ProjectAddAndUpdate
            projectCode={info?.record?.code}
            info={info}
            form={form}
            setIsOpen={setIsOpen}
            dataSource={dataSource}
            setDataSource={setDataSource}
            handleFieldsChange={handleCheckFormData}
            fileList={fileList}
            setFileList={setFileList}
          />
        );
      }
      case ActionType.VIEW: {
        return <ProjectDetail projectCode={info?.record?.code} />;
      }
      default:
        return <></>;
    }
  };
  return (
    <AppModalV3
      {...modalProps}
      destroyOnClose
      open={isOpen}
      styles={{
        body: {
          height: isMobile ? `${viewPort - 170}px` : 'calc(-475px + 100vh)',
          overflow: info.type === ActionType.VIEW ? 'hidden' : 'auto',
        },
      }}
      onOk={handleSubmit}
    >
      {renderViewComponent()}
    </AppModalV3>
  );
};

export default ProjectModal;
