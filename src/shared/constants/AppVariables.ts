export enum AttachmentType {
  THUMBNAIL_INVENTORY = '1', // Ảnh đại diện giỏ hàng
  IMG_INVENTORY = '2', // Ảnh sản phẩm
  INVENTORY_GROUNDS_TRANSACTION = '3', // Xác nhận đã giao dịch

  AVATAR_EMPLOYEE = '4', // ảnh đại diện nhân viên
  AVATAR_CUSTOMER = '5', // ảnh đại diện khách hàng
  FILE_CUSTOMER = '6', // File khách hàng
  FILE_PROJECT = '7', // File khách hàng
  FILE_TASK = '8', // File công việc
  FILE_TASK_EDITOR = '9', // File hình ảnh công việc trong edior
  FILE_INVENTORY_EDITOR = '10', // File hình ảnh trong sản phẩm edior
  FILE_EMPLOYEE = '13', // File nhân viên,
  EMPLOYEE_ID_CARD_FRONT = '18', // Mặt trước CCCD
  EMPLOYEE_ID_CARD_BACK = '19', // Mặt sau CCCD
  EMPLOYEE_FACE_IMAGE = '20', // Hình ảnh nhân viên
  EMPLOYEE_FACE_VIDEO = '21', // Video hình ảnh nhân viên
  EMPLOYEE_SIGNATURE = '22', // Chữ ký
}

// export type IAttachmentType =
//   (typeof AttachmentType)[keyof typeof AttachmentType];

export enum CustomerAction {
  ADD = 'ADD', // Thêm khách hàng
  VIEW_DETAIL = 'VIEW_DETAIL', // Xem chi tiết khách hàng
  EDIT = 'EDIT', // Sửa thông tin khách hàng
  ATTACH_STAFF = 'ATTACH_STAFF', // Gán nhân sự
  DOWNLOAD_INFO = 'DOWNLOAD_INFO', // Tải xuống thông tin khách hàng
  DELETE = 'DELETE', // Xóa khách hàng
  ADD_INVENTORY_INTERESTED = 'ADD_INVENTORY_INTERESTED', // Thêm sản phẩm quan tâm
  UPDATE_STATUS = 'UPDATE_STATUS', // Cập nhật trạng thái khách hàng
  ATTACH_TAGS = 'ATTACH_TAGS', // Gán Tags
  IMPORT = 'IMPORT', // Tải lên khách hàng
  MERGE = 'MERGE', // Gộp khách hàng
  DOWLOAD_CUSTOMER_LIST = 'DOWLOAD_CUSTOMER_LIST',
}

export enum TaskAction {
  ADD = 'ADD', // Thêm công việc
  VIEW_DETAIL = 'VIEW_DETAIL', // Xem chi tiết
  EDIT = 'EDIT', // Sửa thông tin
  ASSIGN = 'ASSIGN', // Phân công người phụ trách
  ADD_SUBTASKS = 'ADD_SUBTASKS', // Thêm công việc con
  DELETE = 'DELETE', // Xóa
}

export enum UpdateFieldTaskAction {
  NAME = 'NAME', // Trường tên công việc
  DESCRIPTION = 'DESCRIPTION', // Trường mô tả công việc
  PROGRESS = 'PROGRESS', // Trường tiến độ
  PRIORITY = 'PRIORITY', // Trường độ ưu tiên
  START_DATE = 'START_DATE', // Trường ngày bắt đầu
  END_DATE = 'END_DATE', // Trường ngày kết thúc
  PARENT_TASK = 'PARENT_TASK', // Trường công việc cha
  WORK_FLOW_STATUS = 'WORK_FLOW_STATUS', // Trường trạng thái công việc
  JOB_TYPE = 'JOB_TYPE', // Trường loại công việc
  ASSIGNEES = 'ASSIGNEES', // Trường người phụ trách
  REPORTERS = 'REPORTERS', // Trường Người báo cáo
  CUSTOMERS = 'CUSTOMERS', // Trường khách hàng
  INVENTORIES = 'INVENTORIES', // Trường mặt hãng
  CREATEDBY = 'CREATEDBY', // Người giao việc
}

export enum ActionType {
  ADD = 'add',
  EDIT = 'edit',
  VIEW = 'view',
  IMPORT = 'import',
  PERMISSION = 'permission',
}

export const DraftStrings = {
  pickList: 'pickListDraft',
  property: 'propertyDraft',
  department: 'departmentDraft',
  inventory: 'inventoryDraft',
  inventoryEdit: 'inventoryEditDraft',
  inventoryWarehouse: 'inventoryWarehouseDraft',
  salesProgram: 'salesProgramDraft',
  customer: 'customerDraft',
};

export const hex2rgba = (hex, alpha = 1) => {
  const [r, g, b] = hex.match(/\w\w/g).map((x) => parseInt(x, 16));
  return `rgba(${r},${g},${b},${alpha})`;
};

export enum PropertyType {
  TYPE_STR = 'type_str',
  TYPE_LIST = 'type_list',
  TYPE_NUM = 'type_num',
  TYPE_DATE = 'type_date',
  TYPE_PHONE = 'type_phone',
  TYPE_PROVINCE = 'type_province',
  TYPE_DISTRICT = 'type_district',
  TYPE_WARDS = 'type_wards',
  TYPE_LIST_CUSTOM = 'type_list_custom',
  TYPE_AREA = 'type_area',
  TYPE_VARS_MAP = 'type_vars_map',
}

export enum SUB_CODE_RESPONSE {
  NOT_ATHORIZED = '1403',
  NOT_FOUND = '1404',
}

export enum API_RESPONSE_CODE {
  SUCCESS = '200',
  NOT_FOUND = '404',
  NOT_ATHORIZED = '401',
  ERROR = '500',
}

export const AdvanceSearchField = [
  'projectCode',
  'formCodes',
  'inventoryWarehouseCode',
  'status',
  'approveStatus',
  'usedStatus',
  'dataTypeCode',
  'isSystem',
  'departments',
  'positions',
  'types',
  'customerGroup',
  'customerSource',
  'staffInCharges',
  'tags',
  'customerStatus',
  'propertyCodeConditions',
  'customerCodes',
  'assignees',
  'customers',
  'inventories',
  'jobTypes',
  'priorities',
  'workflowStatusCodes',
  'createdBy',
  'reporters',
  'stickies',
  'leftDepartment',
  'taskIds',
  'inventoryIds',
  'customerIds',
  'employeeIds',
];
