export enum VIEW_MODE {
  KANBAN = 'KANBAN',
  LIST = 'LIST',
}

export type TaskSearchParams = {
  page: number;
  pageSize: number;
  searchText: string;
  status: string[];
  createdBy: string;
  assignees: string;
  priorities: string;
  jobTypes: string;
  fromDate: string;
  toDate: string;
  projectCode: string | null;
  taskDateFilter: string;
  isSearchForMe: boolean;
  sortType: string;
  stickies: string[];
};
