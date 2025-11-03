import AppControlAction from 'components/atoms/AppControlAction';
import React from 'react';

const routesConfig = [
  {
    id: 'dashboard',
    title: 'Dashboard',
    messageId: 'navbar.dashboard',
    type: 'item',
    path: '/dashboard',
    icon: <AppControlAction variant="dashboard" />,
  },
  {
    id: 'warehouse-management',
    title: 'Quản lý kho hàng',
    messageId: 'navbar.warehouseManagement',
    type: 'collapse',
    icon: <AppControlAction variant="warehouseManagement" />,
    children: [
      {
        id: 'inventory-warehouse',
        title: 'Danh sách kho hàng',
        messageId: 'common.inventoryWarehouseList',
        type: 'item',
        path: '/warehouse-management/inventory-warehouse',
      },
    ],
  },
  {
    id: 'product-management',
    title: 'Quản lý sản phẩm',
    messageId: 'navbar.productManagement',
    type: 'collapse',
    icon: <AppControlAction variant="productManagement" />,
    children: [
      {
        id: 'products',
        title: 'Danh sách sản phẩm',
        messageId: 'subNavbar.productList',
        type: 'item',
        path: '/product-management/products',
      },
    ],
  },
  {
    id: 'inventory-management',
    title: 'Quản lý giỏ hàng',
    messageId: 'navbar.inventoryManagement',
    type: 'collapse',
    icon: <AppControlAction variant="inventoryManagement" />,
    children: [
      {
        id: 'carts',
        title: 'Giỏ hàng bán',
        messageId: 'subNavbar.cart',
        type: 'item',
        path: '/inventory-management/carts',
      },
    ],
  },
  {
    id: 'employee-management',
    title: 'Quản lý nhân sự',
    messageId: 'navbar.employeeManagement',
    type: 'collapse',
    icon: <AppControlAction variant="employeeManagement" />,
    children: [
      {
        id: 'employees',
        title: 'Danh sách nhân sự',
        messageId: 'subNavbar.employeeList',
        type: 'item',
        path: '/employee-management/employees',
      },
    ],
  },
  {
    id: 'customer-management',
    title: 'Quản lý khách hàng',
    messageId: 'navbar.customerManagement',
    type: 'collapse',
    icon: <AppControlAction variant="customerManagement" />,
    children: [
      {
        id: 'customers',
        title: 'Danh sách khách hàng',
        messageId: 'subNavbar.customerList',
        type: 'item',
        path: '/customer-management/customers',
      },
    ],
  },
  {
    id: 'task-management',
    title: 'Quản lý công việc',
    messageId: 'navbar.taskManagement',
    type: 'collapse',
    icon: <AppControlAction variant="taskManagement" />,
    children: [
      {
        id: 'tasks',
        title: 'Danh sách công việc',
        messageId: 'subNavbar.taskList',
        type: 'item',
        path: '/task-management/tasks',
      },
    ],
  },
  {
    id: 'configuration',
    title: 'Quản lý cấu hình',
    messageId: 'navbar.configuration',
    type: 'collapse',
    icon: <AppControlAction variant="configuration" />,
    children: [
      {
        id: 'projects',
        title: 'Dự án & Nhân sự',
        messageId: 'subNavbar.projects',
        type: 'item',
        path: '/configuration/projects',
      },
      {
        id: 'departments',
        title: 'Phòng ban & Nhân sự',
        messageId: 'subNavbar.departments',
        type: 'item',
        path: '/configuration/departments',
      },
      {
        id: 'authen',
        title: 'Quyền & Phân quyền',
        messageId: 'subNavbar.authen',
        type: 'item',
        path: '/configuration/authen',
      },
      {
        id: 'work-flows',
        title: 'Quy trình công việc',
        messageId: 'subNavbar.workflows',
        type: 'item',
        path: '/configuration/work-flows',
      },
      {
        id: 'forms',
        title: 'Biểu mẫu sản phẩm',
        messageId: 'subNavbar.forms',
        type: 'item',
        path: '/configuration/forms',
      },
    ],
  },
  {
    id: 'category-management',
    title: 'Quản lý danh mục',
    messageId: 'navbar.categoryManagement',
    type: 'collapse',
    icon: <AppControlAction variant="dataConfiguration" />,
    children: [
      {
        id: 'positions',
        title: 'Chức danh',
        messageId: 'subNavbar.position',
        type: 'item',
        path: '/category-management/positions',
      },
      {
        id: 'tags',
        title: 'Nhãn KH & Công việc',
        messageId: 'subNavbar.tags',
        type: 'item',
        path: '/category-management/tags',
      },
      {
        id: 'job-types',
        title: 'Loại hình công việc',
        messageId: 'subNavbar.jobTypes',
        type: 'item',
        path: '/category-management/job-types',
      },
    ],
  },
  {
    id: 'data-configuration',
    title: 'Định nghĩa dữ liệu',
    messageId: 'navbar.dataConfiguration',
    type: 'collapse',
    icon: <AppControlAction variant="dataConfiguration" />,
    children: [
      {
        id: 'properties',
        title: 'Thuộc tính sản phẩm',
        messageId: 'subNavbar.properties',
        type: 'item',
        path: '/data-configuration/properties',
      },
      {
        id: 'pick-lists',
        title: 'Dữ liệu danh sách',
        messageId: 'subNavbar.pickLists',
        type: 'item',
        path: '/data-configuration/pick-lists',
      },
    ],
  },
];

export default routesConfig;
