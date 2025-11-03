import { IIsSearchFor } from 'types/models/Inventory';

export type ProductFilterProps = {
  page: number;
  pageSize: number;
  searchText?: string;
  approveStatus?: string[];
  inventoryWarehouseCode?: string[];
  createdBy?: string[];
  formCodes?: string | string[];
  fromDate?: string;
  toDate?: string;
  isAlphabet?: boolean;
  isSearchCart?: boolean;
  isSearchFor: IIsSearchFor;
  dynamicQuery?: any;
};
