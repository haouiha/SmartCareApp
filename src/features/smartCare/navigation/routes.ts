export const SMART_CARE_ROUTES = {
  MAIN: 'Main',
  ADD_REQUEST: 'AddRequest',
  REQUEST_DETAIL: 'RequestDetail',
} as const;

export type SmartCareStackParamList = {
  [SMART_CARE_ROUTES.MAIN]: undefined;
  [SMART_CARE_ROUTES.ADD_REQUEST]: undefined;
  [SMART_CARE_ROUTES.REQUEST_DETAIL]: { id: string };
};
