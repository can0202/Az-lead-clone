import { Image } from 'antd';

import AppButton from 'components/atoms/AppButton';
import './styles.scss';

type PropsTypes = {
  image: any;
  title: string;
  description: string;
  buttonText: string;
  onClick?: () => void;
};
const AppVerifyEmail = (props: PropsTypes) => {
  const { image, title, description, buttonText, onClick } = props;
  return (
    <div className="verify-email">
      <Image src={image} preview={false} alt="verify email" />
      <div className="verify-email__content">
        <p>{title}</p>
        <span>{description}</span>
      </div>
      <AppButton type="primary" onClick={onClick}>
        {buttonText}
      </AppButton>
    </div>
  );
};
export default AppVerifyEmail;
