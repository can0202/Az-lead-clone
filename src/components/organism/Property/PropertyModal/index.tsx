import { ActionType } from 'shared/constants/AppVariables';
import AppModalV3 from 'components/molecules/AppModalV3';
import useViewportHeight from 'hook/useViewportHeight';
import useResize from 'hook/useResize';

import usePropertyModal from './usePropertyModal';
import PropertyViewDetail from '../PropertyViewDetail';
import PropertyAddAndUpdate from '../PropertyAddAndUpdate';

type PropsTypes = {
  info: any;
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
  handleClose?: () => void;
  zIndex?: number;
};
const PropertyModal = (props: PropsTypes) => {
  const { info, isOpen, setIsOpen } = props;
  const viewPort = useViewportHeight();
  const isMobile = useResize(767);
  const {
    form,
    popForm,
    modalProps,
    handleSubmit,
    handleClose,
    handleChangeModalProps,
  } = usePropertyModal(info, setIsOpen);

  return (
    <>
      <AppModalV3
        open={isOpen}
        onOk={handleSubmit}
        onCancel={handleClose}
        onClosable={handleClose}
        width={720}
        styles={{
          body: {
            height: isMobile ? `${viewPort - 200}px` : 'calc(100vh - 415px)',
          },
        }}
        {...modalProps}
      >
        {info?.type === ActionType.VIEW ? (
          <PropertyViewDetail propertyCode={info?.record?.code} />
        ) : (
          <PropertyAddAndUpdate
            form={form}
            popForm={popForm}
            info={info}
            handleChangeModalProps={handleChangeModalProps}
          />
        )}
      </AppModalV3>
    </>
  );
};

export default PropertyModal;
