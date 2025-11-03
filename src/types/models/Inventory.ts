export const IsSearchFor = {
  ALL: '1',
  ME: '2',
  MY_EMPLOYEE: '3',
} as const;

export type IIsSearchFor = (typeof IsSearchFor)[keyof typeof IsSearchFor];
