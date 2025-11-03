import { memo } from 'react';
import { useIntl } from 'react-intl';
import { Col, Row } from 'antd';

import AppProgress from 'components/molecules/AppProgress';
import AppModalV3 from 'components/molecules/AppModalV3';
import { ActionType } from 'shared/constants/AppVariables';
import AppTitleLable from 'components/atoms/AppTitleLable';

import Step1 from './Step1';
import Step2 from './Step2';
import useProductsAddAndUpdate from './useProductsAddAndUpdate';
export type InfoType = {
  type: ActionType;
  record?: any;
  action?: () => void;
};

type PropsTypes = {
  info: InfoType;
  open: boolean;
  setOpen: (open: boolean) => void;
};
const ProductsAddAndUpdate = (props: PropsTypes) => {
  const { info, open, setOpen } = props;
  const { messages } = useIntl();
  const {
    getTitle,
    modalProps,
    current,
    form1,
    form2,
    items,
    handleChangeModalProps,
    handleSubmit,
    handleClose,
    handleClosable,
    handleSetFormData,
  } = useProductsAddAndUpdate(info, open, setOpen);

  return (
    <AppModalV3
      {...modalProps}
      title={
        info?.type == ActionType.ADD ? (
          (messages['common.addInventory'] as string)
        ) : (
          <AppTitleLable
            title={'common.editInventory'}
            recordTitle={info?.record?.code}
          />
        )
      }
      open={open}
      onOk={handleSubmit}
      onCancel={handleClose}
      onClosable={handleClosable}
      isFullScreen={true}
      destroyOnClose
    >
      <Row gutter={[0, 24]}>
        <Col xs={24}>
          <AppProgress current={current} items={items} />
        </Col>
        <Col xs={24}>
          <div className={current == 0 ? 'block-display' : 'none-display'}>
            <Step1
              info={info}
              form={form1}
              handleSetFormData={handleSetFormData}
              handleChangeModalProps={handleChangeModalProps}
            />
          </div>
          <div className={current == 1 ? 'block-display' : 'none-display'}>
            <Step2
              info={info}
              form={form2}
              current={current}
              handleSetFormData={handleSetFormData}
              handleChangeModalProps={handleChangeModalProps}
            />
          </div>
        </Col>
      </Row>
    </AppModalV3>
  );
};

export default memo(ProductsAddAndUpdate);
