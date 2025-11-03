import _defineProperty from "@babel/runtime/helpers/defineProperty";
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
import { createWithConfig } from '../ensure-design-token-usage';
import ruleMeta from '../ensure-design-token-usage/rule-meta';
import { createLintRule } from '../utils/create-rule';
var defaultConfig = {
  domains: ['spacing'],
  applyImport: true,
  shouldEnforceFallbacks: false
};
var rule = createLintRule({
  meta: _objectSpread(_objectSpread({}, ruleMeta), {}, {
    name: 'ensure-design-token-usage/preview',
    docs: _objectSpread(_objectSpread({}, ruleMeta.docs), {}, {
      description: 'Enforces usage of pre-release design tokens rather than hard-coded values.',
      recommended: false,
      severity: 'warn'
    })
  }),
  create: createWithConfig(defaultConfig)
});
export default rule;