import { AppState } from '@auth0/auth0-react';
import { FormInstance } from 'antd';
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import { onGetCurrentUser } from 'redux/actions/Auth';
import { onDeleteAvatarUser } from 'redux/actions/Employees';
import { onUploadFile } from 'redux/actions/UploadCommon';
import { pageSize } from 'shared/constants/AppConst';
import { AttachmentType } from 'shared/constants/AppVariables';
import { SelectOptionProps } from 'types/object';
import {
  getInventoryOptionsByValues,
  getOptionsByValues,
} from 'utils/ObjectHelper';

const useCustomerAddAndUpdate = (
  info,
  form: FormInstance,
  customerDetails: any,
  handleSetFormData: (dataItems: Array<{ key: string; value: any }>) => void,
  setThumbnailAvatar: any,
) => {
  const dispatch = useDispatch();
  const { categories } = useSelector<AppState, AppState['category']>(
    ({ category }) => category,
  );
  const [statusOptions, setStatusOptions] = useState([]);
  const [customerTypeOptions, setCustomerTypeOptions] = useState([]);

  const [initTags, setInitTags] = useState([]);
  const [tagSearchParams, setTagSearchParams] = useState({
    page: 1,
    pageSize: pageSize.LOAD_MORE,
    isLoadMore: true,
    isAlphabet: true,
    viewMode: true,
  });

  const [initInventories, setInitInventories] = useState([]);
  const [inventoriesSearchParams, setInventoriesSearchParams] = useState({
    page: 1,
    pageSize: pageSize.LOAD_MORE,
    isLoadMore: true,
    isAlphabet: true,
  });
  const [initProjects, setInitProjects] = useState([]);
  const [projectSearchParams, setProjectSearchParams] = useState({
    page: 1,
    pageSize: pageSize.LOAD_MORE,
    isLoadMore: true,
    isAlphabet: true,
    viewMode: true,
  });

  const [windowWidth, setWindowWidth] = useState(window.innerWidth);

  useEffect(() => {
    const handleResize = () => {
      setWindowWidth(window.innerWidth); // Update state to force re-render
    };

    window.addEventListener('resize', handleResize); // Listen to window resize events

    return () => {
      window.removeEventListener('resize', handleResize); // Clean up listener on unmount
    };
  }, []);

  useEffect(() => {
    if (categories) {
      const lanesInfo = info?.lanesInfo;
      const statusOptions = getOptionsByValues(
        categories?.customerStatusShopCat || [],
      );
      const customerTypeOtions = getOptionsByValues(
        categories?.customerTypeShopCat || [],
      );
      setStatusOptions(statusOptions);
      setCustomerTypeOptions(customerTypeOtions);
      if (!customerDetails) {
        const statusLaneInfo = lanesInfo?.status;
        const customerTypeFirst: any = customerTypeOtions[0];
        const statusFirst: any = statusOptions[0].value;
        const statusValue = statusLaneInfo || statusFirst;
        form.setFieldsValue({
          customerType: customerTypeFirst?.value,
          status: statusValue,
        });
        handleSetFormData([
          {
            key: 'customerType',
            value: customerTypeFirst?.value,
          },
          {
            key: 'status',
            value: statusValue,
          },
        ]);
      }
    }
  }, [categories, customerDetails, info]);

  useEffect(() => {
    if (customerDetails) {
      const inventoryInterested: Array<SelectOptionProps> =
        getInventoryOptionsByValues(customerDetails?.inventoryInterested || []);
      setInitInventories(inventoryInterested);

      const tagOptions: Array<SelectOptionProps> = getOptionsByValues(
        customerDetails?.tags || [],
      );
      setInitTags(tagOptions);
    }
  }, [customerDetails]);

  const onUploadAvatar = async (item: any) => {
    if (item) {
      const image = item;
      const type = AttachmentType.AVATAR_CUSTOMER;
      const res: any = await dispatch(onUploadFile(image, type));
      const { id } = res;
      const data = [
        {
          key: 'avatar',
          value: [id],
        },
      ];
      handleSetFormData(data);
      setThumbnailAvatar(res);
    }
  };

  const handleDeleteAvatar = async () => {
    const res: any = await dispatch(onDeleteAvatarUser());
    if (res) {
      const { id, url } = res;
      setThumbnailAvatar(res);
      await dispatch(onGetCurrentUser());
    }
  };

  return {
    statusOptions,

    initTags,
    tagSearchParams,
    setTagSearchParams,

    onUploadAvatar,
    handleDeleteAvatar,
    customerTypeOptions,

    initInventories,
    inventoriesSearchParams,
    setInventoriesSearchParams,

    initProjects,
    projectSearchParams,
    setProjectSearchParams,

    windowWidth,
  };
};

export default useCustomerAddAndUpdate;
