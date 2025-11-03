/* eslint-disable @next/next/no-img-element */
import { Col, message, Row, Tooltip } from 'antd';
import React from 'react';
import Image from 'next/image';

import IntlMessages from '@crema/utility/IntlMessages';
import labelImg from 'assets/icon/documents_label.png';
import LinkIcon from 'assets/task/link.svg';
import useResize from 'hook/useResize';

import AppTypo from '../AppTypo';
import styles from './index.module.scss';

type AppTitleLableProps = {
  recordTitle?: string | React.ReactNode;
  title?: React.ReactNode | string | any;
  link?: string;
};

export const copyTextToClipboard = async (text) => {
  try {
    if (!navigator.clipboard) {
      const tempInput = document.createElement('input');
      tempInput.value = text;
      document.body.appendChild(tempInput);
      tempInput.select();
      await document.execCommand('copy');
      document.body.removeChild(tempInput);
    } else {
      message.success('Sao chép thành công!');
      await navigator.clipboard.writeText(text);
    }
  } catch (err) {
    console.error('Failed to copy: ', err);
  }
};

const AppTitleLable = (props: AppTitleLableProps) => {
  const { title, recordTitle, link } = props;
  const isMobile = useResize(767);
  return (
    <Row gutter={[12, 12]} align={'middle'} wrap={false}>
      {recordTitle && (
        <Col flex={'none'}>
          <div className={styles.title_label}>
            <img src={labelImg.src} alt="" />
            <label>{recordTitle}</label>
          </div>
        </Col>
      )}
      {title && (
        <Col>
          <AppTypo variant="p-xl-semi">
            <span className="limit-text limit-text-1">
              <IntlMessages id={title} />
            </span>
          </AppTypo>
        </Col>
      )}
      {link && (
        <Col>
          <Tooltip title={'Sao chép đường dẫn công việc.'}>
            <Image
              onClick={() => copyTextToClipboard(link)}
              src={LinkIcon.src}
              alt=""
              width={24}
              height={24}
              style={{ cursor: 'pointer' }}
            />
          </Tooltip>
        </Col>
      )}
    </Row>
  );
};

export default AppTitleLable;
