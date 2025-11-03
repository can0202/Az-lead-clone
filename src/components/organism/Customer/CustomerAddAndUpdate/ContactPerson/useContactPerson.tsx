import {
  Form,
  Input,
  InputRef,
  Menu,
  Popover,
  Rate,
  Tooltip,
  message,
} from 'antd';
import { FormInstance } from 'antd/lib';
import React, {
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from 'react';
import { AiOutlineEllipsis } from 'react-icons/ai';

import AppFormItem from 'components/atoms/AppFormItem';
import IntlMessages from '@crema/utility/IntlMessages';
import { ContactyPersonAction } from 'shared/constants/AppActions';
import AppText from 'components/atoms/AppText';
import { AppModalProps } from 'components/molecules/AppModalV3';
import AppControlAction from 'components/atoms/AppControlAction';

import AddContactPerson from './AddContactPerson';

const EditableContext = React.createContext<FormInstance<any> | null>(null);
const EditableRow = ({ index, ...props }) => {
  const [form] = Form.useForm();
  return (
    <Form form={form} component={false}>
      <EditableContext.Provider value={form}>
        <tr {...props} />
      </EditableContext.Provider>
    </Form>
  );
};

interface EditableCellProps {
  title: React.ReactNode;
  editable: boolean;
  children: React.ReactNode;
  dataIndex: keyof any;
  record: any;
  handleSave: (record: any) => void;
}
const EditableCell: React.FC<EditableCellProps> = ({
  title,
  editable,
  children,
  dataIndex,
  record,
  handleSave,
  ...restProps
}) => {
  const [editing, setEditing] = useState(false);
  const inputRef = useRef<InputRef>(null);
  const form = useContext(EditableContext)!;

  useEffect(() => {
    if (editing) {
      inputRef.current!.focus();
    }
  }, [editing]);

  const toggleEdit = () => {
    setEditing(!editing);
    form.setFieldsValue({ [dataIndex]: record[dataIndex] });
  };

  const save = async () => {
    const values = await form.validateFields();
    toggleEdit();
    handleSave({ ...record, ...values });
  };

  let childNode = children;
  if (editable) {
    childNode = editing ? (
      <AppFormItem style={{ margin: 0 }} name={dataIndex}>
        <Input
          ref={inputRef}
          onPressEnter={save}
          onBlur={save}
          placeholder="Nhập giá trị..."
        />
      </AppFormItem>
    ) : (
      <div className="editable-cell-value-wrap" onClick={toggleEdit}>
        {children}
      </div>
    );
  }

  return <td {...restProps}>{childNode}</td>;
};

const useContactPerson = (
  customerContacts: Array<any>,
  handleSetFormData: (dataItems: Array<{ key: string; value: any }>) => void,
  isClick: boolean,
  setIsClick: any,
) => {
  const [current, setCurrent] = useState(1);
  const [isOpen, setIsOpen] = useState(false);
  const [modalInfo, setModalInfo] = useState<any>(null);
  const [dataSource, setDataSource] = useState<Array<any>>([]);

  useEffect(() => {
    if (isClick) {
      handleAddContact();
      setIsClick(false);
    }
  }, [isClick]);

  useEffect(() => {
    if (customerContacts?.length > 0) {
      const dataSource = customerContacts?.map((item, index) => {
        return {
          ...item,
          key: index + 1,
          index: index + 1,
        };
      });
      setDataSource(dataSource);
    } else setDataSource([]);
  }, [customerContacts]);

  const handleAction = (action: ContactyPersonAction, record: any) => {
    switch (action) {
      case ContactyPersonAction.SET_IS_MAIN: {
        const customerContacts = dataSource?.map((item) => {
          return {
            ...item,
            isMain: item.key === record.key ? true : false,
            key: item.key,
          };
        });
        const data = [
          {
            key: 'customerContacts',
            value: customerContacts,
          },
        ];
        handleSetFormData(data);
        setDataSource(customerContacts);

        message.success('Thiết lập người liên hệ chính thành công!');
        break;
      }
      case ContactyPersonAction.EDIT: {
        const modalInfo: AppModalProps = {
          title: 'Chỉnh sửa liên hệ',
          children: (
            <AddContactPerson
              form={form}
              setModalInfo={setModalInfo}
              record={record}
            />
          ),
          okText: <IntlMessages id="common.update" />,
          cancelText: <IntlMessages id="common.cancel" />,
          width: 800,
          disabled: false,
          onOk: () => {
            const newDataSource = dataSource?.map((item) => {
              if (item.key === record.key) {
                return {
                  ...item,
                  ...form.getFieldsValue(),
                };
              }
              return item;
            });
            setDataSource(newDataSource);
            const data = [
              {
                key: 'customerContacts',
                value: newDataSource,
              },
            ];
            handleSetFormData(data);
            form.resetFields();
            setIsOpen(false);
          },
          onCancel: () => {
            setIsOpen(false);
            form.resetFields();
          },
          onClosable: () => {
            setIsOpen(false);
            form.resetFields();
          },
        };
        setModalInfo(modalInfo);
        setIsOpen(true);
        break;
      }
      case ContactyPersonAction.DELETE: {
        let newData = dataSource.filter((item: any) => item.key !== record.key);
        newData = newData.map((item, index) => {
          return {
            ...item,
            key: index,
            index: index,
          };
        });
        setDataSource(newData);
        const data = [
          {
            key: 'customerContacts',
            value: newData,
          },
        ];
        handleSetFormData(data);
        message.success('Xóa thành công!');
        break;
      }
      default: {
        message.error('Thao tác không phù hợp!');
      }
    }
  };

  const defaultColumns = [
    {
      title: 'STT',
      dataIndex: 'key',
      width: 40,
      render: (text, record) => {
        const index = record?.index;
        return <AppText ellipsis>{index}</AppText>;
      },
      align: 'center',
    },
    {
      title: 'Họ và tên',
      dataIndex: 'name',
      width: 120,
      editable: true,
      ellipsis: {
        showTitle: false,
      },
      render: (_: any, record: any) => {
        const style = record?.isMain ? '#FF8C1C' : '#dbdbdb';
        return (
          <Tooltip title={record?.isMain ? 'Liên hệ chính' : ''}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <p>{record?.name}</p>
              <Rate count={1} value={1} style={{ color: style }} />
            </div>
          </Tooltip>
        );
      },
    },
    {
      title: 'Số điện thoại',
      dataIndex: 'phone',
      width: 120,
      editable: true,
      ellipsis: {
        showTitle: false,
      },
    },
    {
      title: 'Email',
      dataIndex: 'email',
      width: 150,
      editable: true,
      ellipsis: {
        showTitle: false,
      },
    },
    {
      title: 'Địa chỉ',
      dataIndex: 'address',
      width: 150,
      editable: true,
      ellipsis: {
        showTitle: false,
      },
    },
    {
      title: 'Mối quan hệ',
      dataIndex: 'relation',
      width: 200,
      editable: true,
      ellipsis: {
        showTitle: false,
      },
    },
    // {
    //   align: 'center',
    //   title: 'Liên hệ chính',
    //   dataIndex: 'isMain',
    //   width: 160,
    //   render: (_: any, record: any) => {
    //     const style = record?.isMain ? '#D1132A' : '#dbdbdb';
    //     return (
    //       <div style={{ textAlign: 'center' }}>
    //         <Rate count={1} value={1} style={{ color: style }} />
    //       </div>
    //     );
    //   },
    // },
    {
      title: 'Thao tác',
      key: 'action',
      width: 100,
      align: 'center',
      fixed: 'right',
      render: (_: any, record: any) => {
        const content = (
          <div style={{ display: 'flex' }}>
            <Menu
              className="popover-menu"
              onClick={(e: any) => {
                handleAction(e.key, record);
              }}
            >
              <Menu.Item key={ContactyPersonAction.SET_IS_MAIN}>
                <AppControlAction variant="star" />
                <IntlMessages id="common.setIsMain" />
              </Menu.Item>
              <Menu.Item key={ContactyPersonAction.EDIT}>
                <AppControlAction variant="edit" />
                <IntlMessages id="common.edit" />
              </Menu.Item>
              <Menu.Item key={ContactyPersonAction.DELETE}>
                <AppControlAction variant="delete" />
                <IntlMessages id="common.delete" />
              </Menu.Item>
            </Menu>
          </div>
        );
        return (
          <Popover content={content} placement="bottom" zIndex={999}>
            <AiOutlineEllipsis
              style={{ cursor: 'pointer', fontSize: '22px' }}
            />
          </Popover>
        );
      },
    },
  ];

  const [form] = Form.useForm();

  const handleAddContact = useCallback(() => {
    const modalInfo: AppModalProps = {
      title: 'Thêm người liên hệ',
      children: <AddContactPerson form={form} setModalInfo={setModalInfo} />,
      okText: <IntlMessages id="common.save" />,
      cancelText: <IntlMessages id="common.cancel" />,
      width: 800,
      disabled: true,
      onOk: () => {
        const { name, phone, email, address, relation } = form.getFieldsValue();
        const record = {
          index: dataSource.length + 1,
          key: dataSource.length + 1,
          name,
          phone,
          email,
          address,
          relation,
        };

        const customerContacts = [...dataSource, record];
        setDataSource(customerContacts);
        const data = [
          {
            key: 'customerContacts',
            value: customerContacts,
          },
        ];
        form.resetFields();
        handleSetFormData(data);
        setIsOpen(false);
      },
      onCancel: () => {
        form.resetFields();
        setIsOpen(false);
      },
      onClosable: () => {
        form.resetFields();
        setIsOpen(false);
      },
    };
    setModalInfo(modalInfo);
    setIsOpen(true);
  }, [dataSource, form, handleSetFormData]);

  const handleSave = (row) => {
    const newData = [...dataSource];
    const index = newData.findIndex((item) => row.key === item.key);
    const item = newData[index];
    newData.splice(index, 1, {
      ...item,
      ...row,
    });
    const data = [
      {
        key: 'customerContacts',
        value: newData,
      },
    ];
    handleSetFormData(data);
    setDataSource(newData);
  };

  const components = {
    body: {
      row: EditableRow,
      cell: EditableCell,
    },
  };

  const columns: any = defaultColumns.map((col) => {
    if (!col.editable) {
      return col;
    }
    return {
      ...col,
      onCell: (record) => ({
        record,
        editable: col.editable,
        dataIndex: col.dataIndex,
        title: col.title,
        handleSave,
      }),
    };
  });
  return {
    dataSource,
    columns,
    handleAddContact,
    isOpen,
    modalInfo,
    current,
    setCurrent,
  };
};

export default useContactPerson;
