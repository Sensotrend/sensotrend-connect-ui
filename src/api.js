import 'whatwg-fetch';

import { isLocalhost } from './serviceWorker';

export const API = isLocalhost
  ? `${origin.substring(0, origin.indexOf(':', 7))}${origin.startsWith('https:') ? ':8443' : ':8080'}/api`
  : '/api';

export const defaultRequestConfig = {
  method: 'GET',
  headers: {
    'Content-Type': 'application/json',
  },
  credentials: isLocalhost ? 'include' : 'same-origin',
  mode: isLocalhost ? 'cors' : 'same-origin',
  cache: 'default',
};

export const postRequestConfig = {
  ...defaultRequestConfig,
  headers: {
    'Content-Type': 'application/x-www-form-urlencoded',
  },
  method: 'POST',
};

let checkLogin;

export const handleError = (response) => {
  if (response.status === 403) {
    if (!checkLogin) {
      checkLogin = fetch(`${API}/user`, defaultRequestConfig)
      .then((response2) => {
        checkLogin = undefined;
        if (response2.status === 205 || response2.status === 404) {
          // console.log('NOT RELOADING!');
          // document.location.reload();
          return ({ json: () => undefined });
        }
        const error = new Error(response.statusText || response.status);
        error.response = response;
        return Promise.reject(error);
      });
    }
    return checkLogin;
  }

  if (response.status < 200 || response.status >= 300) {
    const error = new Error(response.statusText || response.status);
    error.response = response;
    return Promise.reject(error);
  }

  if (response.status === 205) {
    // TODO: cache something in localstorage?
    // console.log('Session information expired, SHOULD RELOAD!');
    // document.location.reload();
    const error = new Error('Session expired!');
    error.response = response;
    return Promise.reject(error);
  }
  return response;
};

export const getJson = (response) => {
  if (!response.json) {
    const error = new TypeError('No JSON data.');
    error.response = response;
    return Promise.reject(error);
  }
  return response.json();
};
