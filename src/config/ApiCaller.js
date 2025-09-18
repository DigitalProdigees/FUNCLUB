import Axios from 'axios';
import Toast from 'react-native-toast-message';
import {NavigationService} from '.';
import {ToastError} from './Constants';
import {Store} from '../redux';
import {AuthAction, LoaderAction} from '../redux/Actions';
// import {BASE_URL} from '../../env';

// Mock base URL for frontend testing
export var baseUrl = 'https://mock-api.example.com';

export const Img_url = '';

// Frontend-only mock mode: when true, all API calls return canned responses
const MOCK_API = true;
const MOCK_LATENCY_MS = 250;

const toAxiosResponse = (status, data) => ({status, data});

const getMockUser = (overrides = {}) => ({
  id: 'mock-user-id',
  name: 'Mock User',
  email_address: 'mock@example.com',
  provider: 'Email',
  login: true,
  ...overrides,
});

const getMockResponse = ({endPoint, method, body = {}, headers = {}}) => {
  const ep = (endPoint || '').toLowerCase();
  switch (ep) {
    case '/auth/sign-up':
      return toAxiosResponse(200, {
        access_token: 'mock-access-token',
        user: getMockUser({email_address: body?.email_address}),
      });
    case '/auth/login':
      return toAxiosResponse(200, {
        user: getMockUser({email_address: body?.email_address}),
        session: {jwt_token: 'mock-jwt-token'},
      });
    case '/auth/social-authentication':
      return toAxiosResponse(200, {
        access_token: 'mock-access-token',
        foundUser: getMockUser({provider: headers?.Provider || 'Google'}),
        login: true,
      });
    case '/auth/social-profile':
      return toAxiosResponse(200, {
        User: getMockUser({name: body?.full_name || 'Mock User'}),
        session: {jwt_token: 'mock-jwt-token'},
        message: 'Profile completed (mock)'.trim(),
      });
    case '/auth/forgot-password':
      return toAxiosResponse(200, {access_token: 'mock-reset-token'});
    case '/auth/resend-otp':
      return toAxiosResponse(200, {message: 'OTP resent (mock)'});
    case '/auth/forgot-password/verify-otp':
    case '/auth/verify-otp':
      return toAxiosResponse(200, {message: 'OTP verified (mock)'});
    case '/account/updateprofile':
      return toAxiosResponse(200, {
        data: getMockUser(),
        message: 'Profile updated (mock)'.trim(),
      });
    case '/upload/uploadprofilepicture':
      return toAxiosResponse(200, {
        data: {url: 'https://example.com/mock-profile.jpg'},
        message: 'Image uploaded (mock)'.trim(),
      });
    default:
      return toAxiosResponse(200, {ok: true});
  }
};

const CancelToken = Axios.CancelToken.source();
// create the source

Axios.interceptors.response.use(
  response => {
    return response;
  },
  async ({response, ...rest}) => {
    if (response?.status === 401 || response?.status === 403) {
      try {
        // let {
        //   AuthReducer: {
        //     user: {refreshToken},
        //   },
        // } = Store.getState();
        //  console.warn("401 UnAuthenticated")
        // Axios.CancelToken();
        // Store.dispatch(AuthAction.ClearRedux());
        // // CancelToken.cancel('Network error');
        // console.log('Auth err', response);
        // Toast.show(ToastError('Session Expired! Please login.'));
        // NavigationService.resetStack('AuthStack');
        // });
      } catch (err) {
        console.log('Error= ===', err);
      }
    }
    return response;
  },
);

export default class ApiCaller {
  //Handle Exception
  static handleError = (ep, dispatch, e) => {
    console.log(`EndPont ${ep} Error`, e);
    dispatch(LoaderAction.LoaderFalse());
    if (e?.message) {
      Toast.show(ToastError(e?.message));
    }
  };

  //Handle Response
  static handleResponse = (ep, dispatch, res) => {
    console.log(`EndPont ${ep} Response`, res);
    dispatch(LoaderAction.LoaderFalse());
    if (res?.status === 200 || res?.status === 201) {
      return res;
    } else {
      console.log('apicaller:', res);
      if (
        res?.data?.status === 403 &&
        res?.data?.message === 'Session expired! Please log-in again.'
      ) {
        Store.dispatch(AuthAction.ClearRedux());
        Toast.show(
          ToastError(
            res?.data?.error || res?.data?.Error || res?.data?.message,
          ),
        );
        NavigationService.resetStack('AuthStack');
      }
      if (res?.data?.error || res?.data?.Error || res?.data?.message) {
        Toast.show(
          ToastError(
            res?.data?.error || res?.data?.Error || res?.data?.message,
          ),
        );
      }
    }
  };

  //Api Call
  static Request = async ({
    endPoint = '',
    method = '',
    body = {},
    headers = {},
    customUrl = '',
    onUploadProgress = () => {},
    dispatch,
  }) => {
    this.source = CancelToken;

    const url = customUrl ? customUrl : `${baseUrl}${endPoint}`;
    // const requestHeaders = {
    //   headers: {
    //     'Accept': 'application/json',
    //     'Content-Type': 'application/json',
    //     'Authorization': Store?.getState()?.AuthReducer?.tempUser?.token ?? Store?.getState()?.AuthReducer?.user?.token,
    //     'Provider': Store?.getState()?.AuthReducer?.tempUser?.provider ?? Store?.getState()?.AuthReducer?.user?.provider,
    //     ...headers,
    //   }
    // };

    const defaultHeaders = {
      Accept: 'application/json',
      'Content-Type': 'application/json',
      Authorization:
        Store?.getState()?.AuthReducer?.tempUser?.token ??
        Store?.getState()?.AuthReducer?.user?.token,
      Provider:
        Store?.getState()?.AuthReducer?.tempUser?.provider ??
        Store?.getState()?.AuthReducer?.user?.provider,
    };
    // Filter out null or undefined values
    const filteredDefaultHeaders = Object.fromEntries(
      Object.entries(defaultHeaders).filter(([_, value]) => value != null),
    );
    // Combine filtered default headers with custom headers
    const requestHeaders = {
      headers: {
        ...filteredDefaultHeaders,
        ...headers, // Custom headers (if provided) will override defaults
      },
    };
    if (method === 'post') {
      requestHeaders.headers.onUploadProgress = progress =>
        onUploadProgress(progress);
    }

    dispatch(LoaderAction.LoaderTrue());

    if (MOCK_API) {
      const mock = getMockResponse({
        endPoint,
        method: (method || '').toLowerCase(),
        body,
        headers: requestHeaders.headers,
      });
      return new Promise(resolve =>
        setTimeout(
          () => resolve(this.handleResponse(endPoint, dispatch, mock)),
          MOCK_LATENCY_MS,
        ),
      );
    }

    if (method === 'get') {
      return Axios[method](url, requestHeaders)
        .then(res => this.handleResponse(endPoint, dispatch, res))
        .catch(err => this.handleError(endPoint, dispatch, err?.response));
    }
    if (method === 'delete') {
      return Axios[method](url, requestHeaders)
        .then(res => this.handleResponse(endPoint, dispatch, res))
        .catch(err => this.handleError(endPoint, dispatch, err?.response));
    } else {
      return Axios[method](url, body, requestHeaders)
        .then(res => this.handleResponse(endPoint, dispatch, res))
        .catch(err => this.handleError(endPoint, dispatch, err?.response));
    }
  };

  static Post = async (endPoint, body, headers = {}) => {
    const normalized = `/${(endPoint || '').replace(/^\/+/, '')}`;
    if (MOCK_API) {
      const mock = getMockResponse({
        endPoint: normalized,
        method: 'post',
        body,
        headers,
      });
      return new Promise(resolve =>
        setTimeout(() => resolve(mock), MOCK_LATENCY_MS),
      );
    }
    const url = `${baseUrl}${normalized}`;
    return Axios.post(url, body, {headers});
  };

  static UploadFile = async (
    endPoint,
    payload,
    customheaders = {},
    dispatch,
  ) => {
    if (MOCK_API) {
      const mock = toAxiosResponse(200, {
        url: 'https://example.com/mock-upload.jpg',
        message: 'Uploaded (mock)'.trim(),
      });
      dispatch(LoaderAction.LoaderFalse());
      return new Promise(resolve =>
        setTimeout(() => resolve(mock.data), MOCK_LATENCY_MS),
      );
    }
    const headers = {
      Authorization:
        Store?.getState()?.AuthReducer?.tempUser?.token ??
        Store?.getState()?.AuthReducer?.user?.token,
      Provider:
        Store?.getState()?.AuthReducer?.tempUser?.provider ??
        Store?.getState()?.AuthReducer?.user?.provider,
      'Content-Type': 'application/json',
      Accept: 'application/json',
      ...customheaders,
    };

    try {
      const response = await fetch(baseUrl + endPoint, {
        method: 'POST',
        headers,
        body: payload,
      });
      const data = await response.json();

      if (response.ok) {
        dispatch(LoaderAction.LoaderFalse());
        return data;
      } else {
        throw new Error(data.message || 'Error in API call');
      }
    } catch (error) {
      throw error;
    }
  };
}
