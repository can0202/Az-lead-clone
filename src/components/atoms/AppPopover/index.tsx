import { Popover, PopoverProps } from 'antd';
import { useState } from 'react';

const AppPopover = (props: PopoverProps) => {
  const [open, setOpen] = useState(false);

  // Xử lý content để đảm bảo kiểu dữ liệu phù hợp
  const renderContent = () => {
    if (typeof props.content === 'function') {
      return props.content(); // Gọi hàm nếu content là một RenderFunction
    }
    return props.content; // Nếu là ReactNode thì trả về trực tiếp
  };
  return (
    <Popover
      trigger="click"
      {...props}
      open={open}
      onOpenChange={(newOpen) => setOpen(newOpen)}
      content={
        <div
          onClick={() => {
            setOpen(false);
          }}
        >
          {renderContent()}
        </div>
      }
      zIndex={props.zIndex ?? 10}
    />
  );
};

export default AppPopover;
