import { API_ENDPOINTS } from 'services/apiUrl';
import API from 'api/Request';
import { SHOW_MESSAGE } from 'types/actions/Common.action';

export const onGetPlacesAutocomplete = (keyword: string) => {
  return async (dispatch: any) => {
    try {
      const reqParams = { keyword: keyword };
      const res = await API.get(API_ENDPOINTS.map.get_places_autocomplete, {
        params: reqParams,
      });
      return res?.data?.data;
    } catch (error: any) {
      return null;
    }
  };
};
