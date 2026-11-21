/**
 * Design-token enforcement:
 * - no hex / named / functional colours outside styles/tokens.css
 * - colour, z-index, radius, shadow, font-size and font-family must come from tokens
 */
const tokenOnly = [
  '/color$/',
  'fill',
  'stroke',
  'z-index',
  'font-size',
  'font-family',
  'border-radius',
  'box-shadow',
];

/** @type {import('stylelint').Config} */
const config = {
  extends: ['stylelint-config-standard'],
  plugins: ['stylelint-declaration-strict-value'],
  rules: {
    'color-no-hex': true,
    'color-named': 'never',
    'function-disallowed-list': [
      'rgb',
      'rgba',
      'hsl',
      'hsla',
      'hwb',
      'lab',
      'lch',
      'oklab',
      'oklch',
    ],
    'scale-unlimited/declaration-strict-value': [
      tokenOnly,
      {
        ignoreValues: [
          'transparent',
          'currentcolor',
          'currentColor',
          'inherit',
          'initial',
          'unset',
          'none',
          '0',
          '50%',
          '1em',
          'auto',
          '-1',
          '1',
        ],
        disableFix: true,
      },
    ],
    'keyframes-name-pattern': ['^[a-z][a-zA-Z0-9]*$', { message: 'Use camelCase keyframe names' }],
    'selector-class-pattern': ['^[a-z][a-zA-Z0-9-]*$', { message: 'Use camelCase or kebab-case' }],
    'selector-pseudo-class-no-unknown': [true, { ignorePseudoClasses: ['global'] }],
    'property-no-unknown': [true, { ignoreProperties: ['composes'] }],
    'no-descending-specificity': null,
    'declaration-property-value-no-unknown': null,
  },
  overrides: [
    {
      files: ['styles/tokens.css'],
      rules: {
        'color-no-hex': null,
        'function-disallowed-list': null,
        'scale-unlimited/declaration-strict-value': null,
      },
    },
  ],
  ignoreFiles: ['.next/**', 'node_modules/**', 'out/**'],
};

export default config;
