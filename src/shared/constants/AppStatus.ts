export enum EmployeeStatus {
  ACTIVE = '1', // Đang hoạt động
  WAITING = '2', // Chờ xác nhận
  REJECTED = '3', // Từ chối
  ON_LEAVE = '4', // Nghỉ phép
  MATERNITY_LEAVE = '5', // Nghỉ thai sản
  SUSPENDED = '6', // Đình chỉ công tác
  RETIREMENT = '7', // Nghỉ hưu
  QUIT = '8', // Nghỉ việc
  INVITATION_CANCELED = '9', // Hủy lời mời,
  NOT_VERIFIED = '10', // Chưa xác thực
  PENDING_APPROVAL = '11', // Chờ phê duyệt KYC
  REJECTED_VERIFICATION = '12', // Bị từ chối xác thực KYC
  NOT_SIGNED = '13', // Chưa ký giao ước
}

export enum ProjectStatus {
  NEW = 1, // Chưa sử dụng/ Mới
  IN_PROGRESS = 2, // Đang diễn ra
  END = 3, // Kết thúc
}

export enum ProjectUsedStatus {
  NOT_YET_USE = 1, // CHưa sử dụng
  IN_USE = 2, // Đang sử dụng
}

export enum CustomerStatus {
  NEW = 1, // Mới
  TAKE_CARING = 2, // Đang chăm sóc
  COMPLETE_TAKE_CARE = 3, // Đã hoàn thành
  STOP_TAKE_CARE = 4, // Ngừng chăm sóc
}
