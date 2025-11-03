export enum InventoriesAction {
  ADD = 'ADD', // Thêm sản phẩm
  VIEW_DETAIL = 'VIEW_DETAIL', // Xem chi tiết sản phẩm
  EDIT = 'EDIT', // Sửa thông tin
  DELETE = 'DELETE', // Xóa sản phẩm
  SEND_APPROVE = 'SEND_APPROVE', // Gửi duyệt
  APPROVAL = 'APPROVE', // Duyệt
  REJECT = 'REJECT', // Từ chối
  ADD_TO_CART = 'ADD_TO_CART', // Thêm vào giỏ hàng
  REMOVE_FROM_CART = 'REMOVE_FROM_CART', // Xóa mặt hàng ra khỏi giỏ hàng
  CHANGE_REVIEWER = 'CHANGE_REVIEWER', // Chỉnh sửa người review - Nằm ngoài quyền
}

export enum WarehouseAction {
  VIEW_DETAIL = 'VIEW_DETAIL', // Xem chi tiết kho hàng
  ADD = 'ADD', // Thêm kho hàng
  EDIT = 'EDIT', // Sửa kho hàng
  DELETE = 'DELETE', // Xóa kho hàng
  ADD_INVENTORIES = 'ADD_INVENTORIES', // Thêm sản phẩm vào kho hàng
  IMPORT = 'IMPORT', // Tải lên kho hàng
}

export enum SalesProgramAction {
  EDIT = 'EDIT', // Sửa chương trình
  ADD_INVENTORIES = 'ADD_INVENTORIES', // Thêm sản phẩm
  SEND_APPROVAL = 'SEND_APPROVAL', // Gửi duyệt chương trình
  DELETE = 'DELETE', // Xóa chương trình
  PENDING = 'PENDING', // Tạm ngừng chương trình
  RE_OPEN = 'RE_OPEN', // Mở lại
  CANCEL_SEND_APPROVAL = 'CANCEL_SEND_APPROVAL', // Hủy gửi duyệt
  ADMIN_ACCEPT = 'ADMIN_ACCEPT', // Admin Duyệt
  ADMIN_INREVIEW = 'ADMIN_INREVIEW', // Admin Review
  ADMIN_REJECT = 'ADMIN_REJECT', // Admin Reject
}

export enum FormsAction {
  ACCESS = 'ACCESS',
  EDIT = 'EDIT',
  DELETE = 'DELETE',
  VIEW_DETAIL = 'VIEW_DETAIL',
  ADD = 'ADD',
  DOWNLOAD = 'DOWNLOAD',
}

export enum ProjectAction {
  ACCESS = 'ACCESS',
  EDIT = 'EDIT',
  DELETE = 'DELETE',
  VIEW_DETAIL = 'VIEW_DETAIL',
  ADD = 'ADD',
}

export enum DepartmentsAction {
  ACCESS = 'ACCESS',
  EDIT = 'EDIT',
  DELETE = 'DELETE',
  VIEW_DETAIL = 'VIEW_DETAIL',
  ADD = 'ADD',
  ADD_EMPLOYEES = 'ADD_EMPLOYEES',
}

export enum PropertiesAction {
  ACCESS = 'ACCESS',
  EDIT = 'EDIT',
  DELETE = 'DELETE',
  VIEW_DETAIL = 'VIEW_DETAIL',
  ADD = 'ADD',
}
export enum RolesAction {
  ACCESS = 'ACCESS',
  EDIT = 'EDIT',
  DELETE = 'DELETE',
  VIEW_DETAIL = 'VIEW_DETAIL',
  ADD = 'ADD',
  SET_PERMISSION = 'SET_PERMISSION',
}

export enum PickListAction {
  VIEW_DETAIL = 'VIEW_DETAIL',
  EDIT = 'EDIT',
  DELETE = 'DELETE',
  ADD = 'ADD',
}

export enum WorkFlowsAction {
  VIEW_DETAIL = 'VIEW_DETAIL',
  EDIT = 'EDIT',
  DELETE = 'DELETE',
  ADD = 'ADD',
}

export enum TagsAction {
  VIEW_DETAIL = 'VIEW_DETAIL', // Xem chi tiết
  EDIT = 'EDIT', // Sửa thông tin
  DELETE = 'DELETE', // Xóa
}

export enum JobTypesAction {
  VIEW_DETAIL = 'VIEW_DETAIL', // Xem chi tiết
  EDIT = 'EDIT', // Sửa thông tin
  DELETE = 'DELETE', // Xóa
}

export enum ContactyPersonAction {
  SET_IS_MAIN = 'SET_IS_MAIN',
  EDIT = 'EDIT',
  DELETE = 'DELETE',
}

export enum SalesTransactionAction {
  VIEW_DETAIL = 'VIEW_DETAIL', // Xem chi tiết
  VIEW_TRADERS = 'VIEW_TRADERS', // Xem người đang giao dịch
  SEND_APPROVAL = 'SEND_APPROVAL', // Gửi duyệt
  PENDING_TRANSACTION = 'PENDING_TRANSACTION', // Tạm ngừng giao dịch
  CONFIRM_TRANSACTION = 'CONFIRM_TRANSACTION', // Xác nhận đã giao dịch
  RE_OPEN_TRANSACTION = 'RE_OPEN_TRANSACTION', // Mở lại giao dịch
  DELETE_INVENTORY = 'DELETE_INVENTORY', // Xóa giao dịch
  CANCEL_SEND_APPROVAL = 'CANCEL_SEND_APPROVAL', // Hủy gửi duyệt
  ADMIN_ACCEPT = 'ADMIN_ACCEPT', // Admin Duyệt
  ADMIN_INREVIEW = 'ADMIN_INREVIEW', // Admin Review
  ADMIN_REJECT = 'ADMIN_REJECT', // Admin Reject
  ENROLL = 'ENROLL', // Tạo giao dịch
}

export enum CartAction {
  ADD_CUSTOMER = 'ADD_CUSTOMER',
  POST_NEWS = 'POST_NEWS',
  REMOVE_FROM_CART = 'REMOVE_FROM_CART',
}

export enum PositionAction {
  VIEW_DETAIL = 'VIEW_DETAIL', // Xem chi tiết
  EDIT = 'EDIT', // Sửa thông tin
  DELETE = 'DELETE', // Xóa
}

export const EmployeeActions = {
  VIEW_DETAIL: 'VIEW_DETAIL', // Xem chi tiết nhân sự
  EDIT: 'EDIT', // Sửa nhân sự
  CANCEL_INVITATION: 'CANCEL_INVITATION', // Hủy lời mời
  UPDATE_STATUS: 'UPDATE_STATUS', //  Cập nhật trạng thái nhân sự
  APPROVAL_EMPLOYEE: 'APPROVAL_EMPLOYEE', // Duyệt nhân sự
  KYC_VERIFICATION: 'KYC_VERIFICATION', // Xây dựng kyc
};

export type IEmployeeActions =
  (typeof EmployeeActions)[keyof typeof EmployeeActions];
