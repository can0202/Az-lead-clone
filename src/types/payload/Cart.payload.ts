import { IIsSearchFor } from 'types/models/Inventory';

export type CartFilterProps = {
  page: number;
  pageSize: number;
  searchText?: string;
  inventoryWarehouseCode?: string[];
  formCodes?: string[] | string;
  isAlphabet?: boolean;
  isSearchCart?: boolean;
  isSearchFor: IIsSearchFor;
  dynamicQuery?: any;
};
