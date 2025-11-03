import React from 'react';

import { getLastWordInitial } from 'components/molecules/AvatarRender';

import styles from './style.module.scss';

interface IProps {
  data: {
    avatar?: string;
    name: string;
    phone: string;
    date: string;
  };
}
const CustomerCard = ({ data }: IProps) => {
  const style = data.avatar
    ? { backgroundImage: `url(${data.avatar})` }
    : {
        backgroundColor: '#E9EFF9',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      };
  return (
    <div className={styles.card} style={style}>
      {!data.avatar && (
        <div className={styles.avatar_text}>
          <span>{getLastWordInitial(data?.name)}</span>
        </div>
      )}
      <div className={styles.info}>
        <p>{data?.name}</p>
        <span>{data?.date}</span>
      </div>
      <div className={styles.phone}>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="16"
          height="16"
          viewBox="0 0 16 16"
          fill="none"
        >
          <path
            fill-rule="evenodd"
            clip-rule="evenodd"
            d="M5.98198 2.60666C5.30244 1.69894 3.96619 1.5553 3.15463 2.36225L2.10823 3.40271C1.75002 3.75889 1.46841 4.26309 1.50228 4.85903C1.56926 6.03758 2.09863 8.42957 4.85724 11.1725C7.81198 14.1105 10.6241 14.2539 11.8301 14.1415C12.3199 14.0959 12.7211 13.8485 13.0195 13.5518L13.9665 12.6101C14.8601 11.7216 14.5845 10.2392 13.4939 9.64629L12.2202 8.95391C11.4978 8.5612 10.6012 8.66964 10.0178 9.2498L9.74577 9.52027C9.72556 9.52731 9.66025 9.54516 9.53538 9.52601C9.25988 9.48375 8.67951 9.25712 7.72751 8.31052C6.77516 7.36358 6.54831 6.78731 6.50616 6.51565C6.48744 6.39501 6.50431 6.33154 6.51126 6.31134L6.67044 6.15307C7.32678 5.50046 7.37556 4.46818 6.82264 3.72959L5.98198 2.60666ZM5.18145 3.20595C4.8437 2.75479 4.21418 2.71892 3.85972 3.07136L2.81332 4.11182C2.59338 4.33052 2.48755 4.57154 2.50067 4.80229C2.55388 5.73869 2.98142 7.89714 5.56233 10.4634C8.26997 13.1557 10.7708 13.2359 11.7373 13.1458C11.9348 13.1274 12.1312 13.0248 12.3144 12.8427L13.2614 11.901C13.6464 11.5182 13.5615 10.8212 13.0163 10.5249L11.7426 9.83248C11.3909 9.64129 10.9789 9.70437 10.7229 9.95892C10.5301 10.1505 10.3587 10.3591 10.0977 10.4563C9.9171 10.5236 9.67899 10.5597 9.38377 10.5145C8.80591 10.4258 8.04041 10.0319 7.02242 9.01964C6.00476 8.00776 5.60747 7.2458 5.51798 6.66895C5.47222 6.37398 5.50872 6.13578 5.5768 5.95508C5.65679 5.7428 5.80745 5.60099 5.96535 5.44395C6.25108 5.15984 6.2911 4.6882 6.02211 4.32889L5.18145 3.20595Z"
            fill="#121111"
          />
        </svg>
        <span>{data.phone}</span>
      </div>
    </div>
  );
};

export default CustomerCard;
