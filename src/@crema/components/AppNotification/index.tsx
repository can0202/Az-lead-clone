import {
  StyledDrowdownWrapper,
  StyledNotifyIcon,
  StyledNotifyLink,
  StyledNotifyText,
} from './index.styled';
import React, { memo } from 'react';
import IntlMessages from '@crema/utility/IntlMessages';
import { Badge, Col, Row } from 'antd';
import AppDropDownV2 from 'components/atoms/AppDropDownV2';
import useAppNotification from './useFunc';
import AppCard from 'components/atoms/AppCard';
import AppText from 'components/atoms/AppText';
import TabsNotify from './TabsNotify';
import { useDispatch } from 'react-redux';
import {
  onDeleteAllNotification,
  onReadAllNotification,
} from 'redux/actions/Notification';
import AppModalV3 from 'components/molecules/AppModalV3';
import AppButton from 'components/atoms/AppButton';
const AppNotification = () => {
  const {
    modalProps,
    dot,
    open,
    setOpen,
    groupNotification,
    handleChangeModalProps,
    totalUnread,
    setIsReloadPage,
  } = useAppNotification();
  const dispatch = useDispatch();

  const items: any = [
    {
      label: (
        <AppCard
          styles={{
            body: {
              padding: 0,
            },
          }}
          title={
            <AppText style={{ color: '#121111', fontSize: 18 }} strong>
              <IntlMessages id="common.notifications" />
            </AppText>
          }
          extra={
            <svg
              onClick={() => setOpen(false)}
              fill-rule="evenodd"
              viewBox="64 64 896 896"
              focusable="false"
              data-icon="close"
              width="1em"
              height="1em"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M799.86 166.31c.02 0 .04.02.08.06l57.69 57.7c.04.03.05.05.06.08a.12.12 0 010 .06c0 .03-.02.05-.06.09L569.93 512l287.7 287.7c.04.04.05.06.06.09a.12.12 0 010 .07c0 .02-.02.04-.06.08l-57.7 57.69c-.03.04-.05.05-.07.06a.12.12 0 01-.07 0c-.03 0-.05-.02-.09-.06L512 569.93l-287.7 287.7c-.04.04-.06.05-.09.06a.12.12 0 01-.07 0c-.02 0-.04-.02-.08-.06l-57.69-57.7c-.04-.03-.05-.05-.06-.07a.12.12 0 010-.07c0-.03.02-.05.06-.09L454.07 512l-287.7-287.7c-.04-.04-.05-.06-.06-.09a.12.12 0 010-.07c0-.02.02-.04.06-.08l57.7-57.69c.03-.04.05-.05.07-.06a.12.12 0 01.07 0c.03 0 .05.02.09.06L512 454.07l287.7-287.7c.04-.04.06-.05.09-.06a.12.12 0 01.07 0z"></path>
            </svg>
          }
          actions={[
            <div className="footer-action">
              <a
                style={{
                  color: '#D1132A',
                  textAlign: 'left',
                  width: 'fit-content',
                }}
                onClick={async () => {
                  await dispatch(onDeleteAllNotification());
                  setIsReloadPage(true);
                }}
              >
                <IntlMessages id="common.deleteAll" />
              </a>
              <AppButton
                onClick={() => {
                  dispatch(onReadAllNotification());
                  setIsReloadPage(true);
                }}
                type="primary"
              >
                Đánh dấu đã đọc
              </AppButton>
            </div>,
          ]}
        >
          <TabsNotify
            groupNotification={groupNotification}
            setOpen={setOpen}
            handleChangeModalProps={handleChangeModalProps}
            setIsReloadPage={setIsReloadPage}
          />
        </AppCard>
      ),
      key: '0',
    },
  ];

  return (
    <>
      <AppModalV3 {...modalProps}></AppModalV3>
      <AppDropDownV2
        open={open}
        menu={{ items }}
        trigger={['click']}
        overlayClassName="notify-dropdown"
        // onOpenChange={() => {
        //   setOpen(false);
        // }}
        destroyPopupOnHide={true}
      >
        <StyledDrowdownWrapper
          onClick={(e) => {
            setOpen(true);
          }}
        >
          <Badge
            count={totalUnread > 99 ? '99+' : totalUnread}
            color="#316585"
            offset={[0, 0]}
          >
            <StyledNotifyLink>
              <StyledNotifyIcon>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                >
                  <path
                    fill-rule="evenodd"
                    clip-rule="evenodd"
                    d="M12 1.25C7.71983 1.25 4.25004 4.71979 4.25004 9V9.7041C4.25004 10.401 4.04375 11.0824 3.65717 11.6622L2.50856 13.3851C1.17547 15.3848 2.19318 18.1028 4.51177 18.7351C5.26738 18.9412 6.02937 19.1155 6.79578 19.2581L6.79768 19.2632C7.56667 21.3151 9.62198 22.75 12 22.75C14.378 22.75 16.4333 21.3151 17.2023 19.2632L17.2042 19.2581C17.9706 19.1155 18.7327 18.9412 19.4883 18.7351C21.8069 18.1028 22.8246 15.3848 21.4915 13.3851L20.3429 11.6622C19.9563 11.0824 19.75 10.401 19.75 9.7041V9C19.75 4.71979 16.2802 1.25 12 1.25ZM15.3764 19.537C13.1335 19.805 10.8664 19.8049 8.62349 19.5369C9.33444 20.5585 10.571 21.25 12 21.25C13.4289 21.25 14.6655 20.5585 15.3764 19.537ZM5.75004 9C5.75004 5.54822 8.54826 2.75 12 2.75C15.4518 2.75 18.25 5.54822 18.25 9V9.7041C18.25 10.6972 18.544 11.668 19.0948 12.4943L20.2434 14.2172C21.0086 15.3649 20.4245 16.925 19.0936 17.288C14.4494 18.5546 9.5507 18.5546 4.90644 17.288C3.57561 16.925 2.99147 15.3649 3.75664 14.2172L4.90524 12.4943C5.45609 11.668 5.75004 10.6972 5.75004 9.7041V9Z"
                    fill="#FCFCFC"
                  />
                </svg>
              </StyledNotifyIcon>
            </StyledNotifyLink>
          </Badge>
        </StyledDrowdownWrapper>
      </AppDropDownV2>
    </>
  );
};

export default memo(AppNotification);
