import { Col, Menu, Row } from 'antd';
import { useEffect, useState } from 'react';
import { useIntl } from 'react-intl';

import IntlMessages from '@crema/utility/IntlMessages';
import AppParagraph from 'components/atoms/AppPharagraph';
import AppSearch from 'components/atoms/AppSearch';
import AppText from 'components/atoms/AppText';
import AppModalV3, { AppModalProps } from 'components/molecules/AppModalV3';
import AppTypo from 'components/atoms/AppTypo';
import AppLoader from '@crema/components/AppLoader';

type PropsTypes = {
  record: any;
  selectedKey: string;
  menuItems: Array<any>;
  submitData: any;
  submitDataDefault: any;
  handleMenuClick: (e: any) => void;
  loading: boolean;
};
const MenuSideBar = (props: PropsTypes) => {
  const { messages } = useIntl();
  const {
    record,
    selectedKey,
    menuItems = [],
    submitData,
    submitDataDefault,
    handleMenuClick,
    loading,
  } = props;
  const [items, setItems] = useState(menuItems);
  const [searchValue, setSearchValue] = useState('');
  const [modalProps, setModalProps] = useState<AppModalProps>({
    open: false,
    title: messages['common.notifications'] as string,
    onOk: () => {
      setModalProps((prev) => ({ ...prev, open: false }));
    },
    onCancel: () => {
      setModalProps((prev) => ({ ...prev, open: false }));
    },
    onClosable: () => {
      setModalProps((prev) => ({ ...prev, open: false }));
    },
    okText: messages['common.agree'] as string,
    cancelText: messages['common.cancel'] as string,
    children: 'Thông tin chưa được lưu lại. Bạn có chắc chắn muốn thoát?',
  });

  useEffect(() => {
    setItems(menuItems);
  }, [menuItems]);

  const handleSearchChange = (e: any) => {
    setSearchValue(e.target.value);
    const newItems = menuItems.filter((item) => {
      return item.label.toLowerCase().includes(e.target.value.toLowerCase());
    });
    setItems(newItems);
  };

  const handlePreChangeMenu = (e: any) => {
    if (e.key !== selectedKey) {
      const isDirty = submitData.some(
        (obj1, index) => obj1.value !== submitDataDefault[index]?.value,
      );

      if (isDirty) {
        setModalProps({
          ...modalProps,
          open: true,
          onOk: () => {
            setModalProps((prev) => {
              handleMenuClick(e);
              return { ...prev, open: false };
            });
          },
        });
      } else {
        handleMenuClick(e);
      }
    }
  };

  if (loading) return <AppLoader />;

  return (
    <>
      <Row gutter={[0, 8]}>
        <Col xs={24}>
          <AppTypo variant="p-lg-semi">
            <IntlMessages id="common.roles" /> {record?.name}
          </AppTypo>
        </Col>

        <Col xs={24}>
          <AppSearch
            placeholder={messages['common.permissionSearchHint'] as string}
            value={searchValue}
            onChange={handleSearchChange}
          />
        </Col>
        <Col xs={24}>
          <Menu
            onClick={handlePreChangeMenu}
            selectedKeys={[selectedKey]}
            mode="inline"
            items={items.map((item) => ({
              ...item,
              style: {
                ...item?.style,
                color:
                  selectedKey === item.key ? '#121111' : item?.style?.color,
                backgroundColor:
                  selectedKey === item.key
                    ? '#EAF0F3'
                    : item.style?.backgroundColor,
                margin: '0',
                padding: '10px 16px',
                marginTop: '8px',
                marginBottom: '8px',
              },
            }))}
            getPopupContainer={function test(node) {
              return node.parentNode as HTMLElement;
            }}
          />
        </Col>
      </Row>
      <AppModalV3 {...modalProps} />
    </>
  );
};

export default MenuSideBar;
