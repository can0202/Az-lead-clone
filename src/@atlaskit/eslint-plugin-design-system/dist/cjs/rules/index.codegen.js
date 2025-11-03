"use strict";

var _interopRequireDefault = require("@babel/runtime/helpers/interopRequireDefault");
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;
var _consistentCssPropUsage = _interopRequireDefault(require("./consistent-css-prop-usage"));
var _ensureDesignTokenUsage = _interopRequireDefault(require("./ensure-design-token-usage"));
var _ensureDesignTokenUsagePreview = _interopRequireDefault(require("./ensure-design-token-usage-preview"));
var _iconLabel = _interopRequireDefault(require("./icon-label"));
var _noBannedImports = _interopRequireDefault(require("./no-banned-imports"));
var _noCssTaggedTemplateExpression = _interopRequireDefault(require("./no-css-tagged-template-expression"));
var _noDeprecatedApis = _interopRequireDefault(require("./no-deprecated-apis"));
var _noDeprecatedDesignTokenUsage = _interopRequireDefault(require("./no-deprecated-design-token-usage"));
var _noDeprecatedImports = _interopRequireDefault(require("./no-deprecated-imports"));
var _noEmptyStyledExpression = _interopRequireDefault(require("./no-empty-styled-expression"));
var _noExportedCss = _interopRequireDefault(require("./no-exported-css"));
var _noExportedKeyframes = _interopRequireDefault(require("./no-exported-keyframes"));
var _noHtmlButtonElement = _interopRequireDefault(require("./no-html-button-element"));
var _noInvalidCssMap = _interopRequireDefault(require("./no-invalid-css-map"));
var _noKeyframesTaggedTemplateExpression = _interopRequireDefault(require("./no-keyframes-tagged-template-expression"));
var _noMargin = _interopRequireDefault(require("./no-margin"));
var _noNestedStyles = _interopRequireDefault(require("./no-nested-styles"));
var _noPhysicalProperties = _interopRequireDefault(require("./no-physical-properties"));
var _noStyledTaggedTemplateExpression = _interopRequireDefault(require("./no-styled-tagged-template-expression"));
var _noUnsafeDesignTokenUsage = _interopRequireDefault(require("./no-unsafe-design-token-usage"));
var _noUnsafeStyleOverrides = _interopRequireDefault(require("./no-unsafe-style-overrides"));
var _noUnsupportedDragAndDropLibraries = _interopRequireDefault(require("./no-unsupported-drag-and-drop-libraries"));
var _preferPrimitives = _interopRequireDefault(require("./prefer-primitives"));
var _useButtonGroupLabel = _interopRequireDefault(require("./use-button-group-label"));
var _useDrawerLabel = _interopRequireDefault(require("./use-drawer-label"));
var _useHeadingLevelInSpotlightCard = _interopRequireDefault(require("./use-heading-level-in-spotlight-card"));
var _useHrefInLinkItem = _interopRequireDefault(require("./use-href-in-link-item"));
var _usePrimitives = _interopRequireDefault(require("./use-primitives"));
var _usePrimitivesText = _interopRequireDefault(require("./use-primitives-text"));
var _useVisuallyHidden = _interopRequireDefault(require("./use-visually-hidden"));
/**
 * THIS FILE WAS CREATED VIA CODEGEN DO NOT MODIFY {@see http://go/af-codegen}
 * @codegen <<SignedSource::23062a8759ba919facf30a402e5546bd>>
 * @codegenCommand yarn workspace @atlaskit/eslint-plugin-design-system codegen
 */
var _default = exports.default = {
  'consistent-css-prop-usage': _consistentCssPropUsage.default,
  'ensure-design-token-usage': _ensureDesignTokenUsage.default,
  'ensure-design-token-usage/preview': _ensureDesignTokenUsagePreview.default,
  'icon-label': _iconLabel.default,
  'no-banned-imports': _noBannedImports.default,
  'no-css-tagged-template-expression': _noCssTaggedTemplateExpression.default,
  'no-deprecated-apis': _noDeprecatedApis.default,
  'no-deprecated-design-token-usage': _noDeprecatedDesignTokenUsage.default,
  'no-deprecated-imports': _noDeprecatedImports.default,
  'no-empty-styled-expression': _noEmptyStyledExpression.default,
  'no-exported-css': _noExportedCss.default,
  'no-exported-keyframes': _noExportedKeyframes.default,
  'no-html-button-element': _noHtmlButtonElement.default,
  'no-invalid-css-map': _noInvalidCssMap.default,
  'no-keyframes-tagged-template-expression': _noKeyframesTaggedTemplateExpression.default,
  'no-margin': _noMargin.default,
  'no-nested-styles': _noNestedStyles.default,
  'no-physical-properties': _noPhysicalProperties.default,
  'no-styled-tagged-template-expression': _noStyledTaggedTemplateExpression.default,
  'no-unsafe-design-token-usage': _noUnsafeDesignTokenUsage.default,
  'no-unsafe-style-overrides': _noUnsafeStyleOverrides.default,
  'no-unsupported-drag-and-drop-libraries': _noUnsupportedDragAndDropLibraries.default,
  'prefer-primitives': _preferPrimitives.default,
  'use-button-group-label': _useButtonGroupLabel.default,
  'use-drawer-label': _useDrawerLabel.default,
  'use-heading-level-in-spotlight-card': _useHeadingLevelInSpotlightCard.default,
  'use-href-in-link-item': _useHrefInLinkItem.default,
  'use-primitives': _usePrimitives.default,
  'use-primitives-text': _usePrimitivesText.default,
  'use-visually-hidden': _useVisuallyHidden.default
};