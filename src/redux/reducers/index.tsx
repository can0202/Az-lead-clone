import { combineReducers } from 'redux';
import { persistReducer } from 'redux-persist';
import storage from 'redux-persist/lib/storage';

import Settings from './Setting';
import Common from './Common';
import Auth from './Auth';
import Shop from './Shop';
import App from './App';
import Category from './Categories';
import Notification from './Notification';
import EnterpriseMember from './EnterpriseMember';
import Signin from './Signin';
import Singup from './Signup';

const authPersistConfig = {
  key: 'auth',
  storage,
  blacklist: [],
  whitelist: [
    'accessToken',
    'refreshToken',
    'isAuthenticated',
    'currentUser',
    'shopCode',
    'draftShopCode',
    'xcrmtoken',
    'workspaces',
    'roles',
    'menu',
    'identifyEmployee',
    'menuPermissions',
    'crmtokenId',
    'authUserInfo',
  ],
};
const shopPersistConfig = {
  key: 'shop',
  storage,
  blacklist: [''],
  whitelist: ['shopInfo'],
};

const appPersistConfig = {
  key: 'app',
  storage,
  blacklist: [''],
  whitelist: ['loadingApp'],
};

const categoriesPersistConfig = {
  key: 'category',
  storage,
  blacklist: [''],
  whitelist: ['categories', 'configurations', 'imageUrls'],
};

const notificationPersistConfig = {
  key: 'notification',
  storage,
  blacklist: [''],
  whitelist: ['groups'],
};

const signinPersistConfig = {
  key: 'signin',
  storage,
  blacklist: [''],
  whitelist: ['email', 'step'],
};

const singupPersistConfig = {
  key: 'signup',
  storage,
  blacklist: [''],
  whitelist: ['email', 'step', 'countdown'],
};

const reducers = combineReducers({
  settings: Settings,
  auth: persistReducer(authPersistConfig, Auth),
  common: Common,
  shop: persistReducer(shopPersistConfig, Shop),
  app: persistReducer(appPersistConfig, App),
  category: persistReducer(categoriesPersistConfig, Category),
  notification: persistReducer(notificationPersistConfig, Notification),
  enterpriseMember: EnterpriseMember,
  signin: persistReducer(signinPersistConfig, Signin),
  signup: persistReducer(singupPersistConfig, Singup),
});

export default reducers;
