import { Progress } from 'antd';

type ProgressProps = {
  percent?: number;
  setPercent?: (value: number) => void;
  trailColor?: string;
  strokeColor?: string;
  showInfo?: boolean;
  status?: 'success' | 'exception' | 'active' | 'normal' | 'active';
};

const AppProgressLine = (props: ProgressProps) => {
  const {
    percent,
    setPercent,
    strokeColor = '#D1132A',
    showInfo = false,
    trailColor,
    status,
  } = props;

  return (
    <Progress
      status={status}
      percent={percent}
      showInfo={showInfo}
      trailColor={trailColor}
      strokeColor={strokeColor}
    />
  );
};

export default AppProgressLine;
