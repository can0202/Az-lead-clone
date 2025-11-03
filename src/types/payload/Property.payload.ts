export type PropertyFilterProps = {
  page: number;
  pageSize: number;
  searchText?: string;
  dataTypeCode?: string[];
  usedStatus?: string[];
  isSystem?: string[];
  isInvisible?: boolean;
};
