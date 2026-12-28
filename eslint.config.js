import globals from 'globals';
import node from 'eslint-plugin-n';
import stylistic from '@stylistic/eslint-plugin';

const rules = {
  '@stylistic/arrow-parens': [
    'error',
    'always',
  ],
  '@stylistic/arrow-spacing': [
    'error',
    {
      before: true,
      after: true,
    },
  ],
  '@stylistic/block-spacing': [
    'error',
    'never',
  ],
  '@stylistic/brace-style': [
    'error',
    '1tbs',
  ],
  '@stylistic/comma-dangle': [
    'error',
    {
      arrays: 'always-multiline',
      objects: 'always-multiline',
      imports: 'always-multiline',
      exports: 'always-multiline',
      functions: 'ignore',
    },
  ],
  '@stylistic/comma-spacing': [
    'error',
    {
      before: false,
      after: true,
    },
  ],
  '@stylistic/comma-style': [
    'error',
    'last',
  ],
  '@stylistic/computed-property-spacing': [
    'error',
    'never',
  ],
  '@stylistic/dot-location': [
    'error',
    'property',
  ],
  '@stylistic/eol-last': [
    'error',
    'never',
  ],
  '@stylistic/function-call-spacing': [
    'error',
    'never',
  ],
  '@stylistic/generator-star-spacing': [
    'error',
    {
      before: false,
      after: true,
    },
  ],
  '@stylistic/implicit-arrow-linebreak': ['off'],
  '@stylistic/indent': [
    'error',
    2,
    {
      SwitchCase: 1,
      VariableDeclarator: {
        var: 2,
        let: 2,
        const: 3,
      },
      outerIIFEBody: 1,
      MemberExpression: 1,
      FunctionDeclaration: {
        parameters: 'first',
        body: 1,
      },
      FunctionExpression: {
        parameters: 'first',
        body: 1,
      },
      CallExpression: {
        arguments: 'first',
      },
      ArrayExpression: 1,
      ObjectExpression: 1,
      ImportDeclaration: 1,
      flatTernaryExpressions: true,
      ignoredNodes: [],
      ignoreComments: false,
    },
  ],
  '@stylistic/jsx-quotes': [
    'error',
    'prefer-double',
  ],
  '@stylistic/key-spacing': [
    'error',
    {
      beforeColon: false,
      afterColon: true,
      mode: 'strict',
    },
  ],
  '@stylistic/keyword-spacing': [
    'error',
    {
      before: true,
      after: true,
    },
  ],
  '@stylistic/line-comment-position': ['off'],
  '@stylistic/linebreak-style': [
    'error',
    'unix',
  ],
  '@stylistic/lines-around-comment': [
    'error',
    {
      beforeBlockComment: true,
      afterBlockComment: false,
      beforeLineComment: true,
      afterLineComment: false,
      allowBlockStart: true,
      allowBlockEnd: true,
      allowClassStart: true,
      allowClassEnd: true,
      allowObjectStart: true,
      allowObjectEnd: true,
      allowArrayStart: true,
      allowArrayEnd: true,
      applyDefaultIgnorePatterns: true,
    },
  ],
  '@stylistic/lines-between-class-members': [
    'error',
    'always',
    {
      exceptAfterSingleLine: true,
    },
  ],
  '@stylistic/list-style': [
    'error',
    {
      empty: 'never',
      singleLine: {
        spacing: 'never',
      },
      overrides: {
        '[]': {
          singleLine: {
            maxItems: 4,
          },
        },
        '{}': {
          singleLine: {
            maxItems: 2,
          },
        },
        IfStatement: 'off',
      },
    },
  ],
  '@stylistic/max-len': [
    'error',
    {
      code: 80,
      tabWidth: 2,
      ignoreTrailingComments: true,
      ignoreUrls: true,
      ignoreStrings: true,
      ignoreTemplateLiterals: true,
      ignoreRegExpLiterals: true,
    },
  ],
  '@stylistic/max-statements-per-line': [
    'error',
    {
      max: 1,
    },
  ],
  '@stylistic/multiline-comment-style': ['off'],
  '@stylistic/multiline-ternary': [
    'warn',
    'always-multiline',
  ],
  '@stylistic/new-parens': ['error'],
  '@stylistic/newline-per-chained-call': [
    'error',
    {
      ignoreChainWithDepth: 2,
    },
  ],
  '@stylistic/no-confusing-arrow': [
    'error',
    {
      allowParens: false,
    },
  ],
  '@stylistic/no-extra-parens': [
    'error',
    'all',
    {
      conditionalAssign: true,
      returnAssign: true,
      nestedBinaryExpressions: false,
      ignoreJSX: 'all',
    },
  ],
  '@stylistic/no-extra-semi': ['error'],
  '@stylistic/no-floating-decimal': ['error'],
  '@stylistic/no-mixed-operators': [
    'error',
    {
      groups: [
        [
          '+',
          '-',
          '*',
          '/',
          '%',
          '**',
        ],
        [
          '&',
          '|',
          '^',
          '~',
          '<<',
          '>>',
          '>>>',
        ],
        [
          '==',
          '!=',
          '===',
          '!==',
          '>',
          '>=',
          '<',
          '<=',
        ],
        [
          '&&',
          '||',
        ],
        [
          'in',
          'instanceof',
        ],
      ],
      allowSamePrecedence: true,
    },
  ],
  '@stylistic/no-mixed-spaces-and-tabs': ['error'],
  '@stylistic/no-multi-spaces': ['error'],
  '@stylistic/no-multiple-empty-lines': [
    'error',
    {
      max: 2,
      maxBOF: 0,
      maxEOF: 0,
    },
  ],
  '@stylistic/no-tabs': ['error'],
  '@stylistic/no-trailing-spaces': [
    'error',
    {
      skipBlankLines: false,
      ignoreComments: false,
    },
  ],
  '@stylistic/no-whitespace-before-property': ['error'],
  '@stylistic/nonblock-statement-body-position': [
    'error',
    'below',
  ],
  '@stylistic/one-var-declaration-per-line': [
    'error',
    'initializations',
  ],
  '@stylistic/operator-linebreak': [
    'error',
    'before',
  ],
  '@stylistic/padded-blocks': [
    'error',
    'never',
  ],
  '@stylistic/padding-line-between-statements': [
    'error',
    {
      blankLine: 'always',
      prev: '*',
      next: [
        'class',
        'function',
        'return',
      ],
    },
    {
      blankLine: 'any',
      prev: [
        'const',
        'let',
        'var',
      ],
      next: [
        'const',
        'let',
        'var',
      ],
    },
    {
      blankLine: 'any',
      prev: [
        'cjs-export',
        'cjs-import',
        'export',
        'import',
      ],
      next: [
        'cjs-export',
        'cjs-import',
        'export',
        'import',
      ],
    },
  ],
  '@stylistic/quote-props': [
    'error',
    'as-needed',
  ],
  '@stylistic/quotes': [
    'error',
    'single',
  ],
  '@stylistic/rest-spread-spacing': [
    'error',
    'never',
  ],
  '@stylistic/semi': [
    'error',
    'always',
  ],
  '@stylistic/semi-spacing': [
    'error',
    {
      before: false,
      after: true,
    },
  ],
  '@stylistic/semi-style': [
    'error',
    'last',
  ],
  '@stylistic/space-before-blocks': [
    'error',
    'always',
  ],
  '@stylistic/space-before-function-paren': [
    'error',
    {
      anonymous: 'never',
      named: 'never',
      asyncArrow: 'always',
    },
  ],
  '@stylistic/space-in-parens': [
    'error',
    'never',
  ],
  '@stylistic/space-infix-ops': [
    'error',
    {
      int32Hint: false,
    },
  ],
  '@stylistic/space-unary-ops': [
    'error',
    {
      words: true,
      nonwords: false,
    },
  ],
  '@stylistic/spaced-comment': [
    'error',
    'always',
    {
      markers: [
        '!',
        '*',
        '#',
      ],
      exceptions: [
        '-',
        '+',
        '=',
        '*',
        '#',
      ],
      block: {
        balanced: true,
      },
    },
  ],
  '@stylistic/switch-colon-spacing': [
    'error',
    {
      before: false,
      after: true,
    },
  ],
  '@stylistic/template-curly-spacing': [
    'error',
    'never',
  ],
  '@stylistic/template-tag-spacing': [
    'error',
    'never',
  ],
  '@stylistic/wrap-iife': [
    'error',
    'inside',
  ],
  '@stylistic/wrap-regex': ['off'],
  '@stylistic/yield-star-spacing': [
    'error',
    {
      before: false,
      after: true,
    },
  ],
  'accessor-pairs': [
    'warn',
    {
      setWithoutGet: true,
      getWithoutSet: false,
    },
  ],
  'array-callback-return': [
    'error',
    {
      allowImplicit: false,
    },
  ],
  'arrow-body-style': [
    'error',
    'always',
  ],
  'block-scoped-var': ['warn'],
  camelcase: [
    'error',
    {
      properties: 'always',
      ignoreDestructuring: false,
    },
  ],
  'capitalized-comments': ['off'],
  'class-methods-use-this': ['warn'],
  complexity: [
    'warn',
    20,
  ],
  'consistent-return': [
    'error',
    {
      treatUndefinedAsUnspecified: false,
    },
  ],
  'consistent-this': [
    'warn',
    'self',
  ],
  'constructor-super': ['error'],
  curly: [
    'error',
    'all',
  ],
  'default-case': ['warn'],
  'default-case-last': ['error'],
  'default-param-last': ['error'],
  'dot-notation': ['error'],
  eqeqeq: [
    'warn',
    'always',
    {
      null: 'ignore',
    },
  ],
  'for-direction': ['error'],
  'func-name-matching': [
    'error',
    'always',
    {
      considerPropertyDescriptor: true,
      includeCommonJSModuleExports: false,
    },
  ],
  'func-names': ['off'],
  'func-style': [
    'warn',
    'expression',
  ],
  'getter-return': [
    'error',
    {
      allowImplicit: false,
    },
  ],
  'grouped-accessor-pairs': [
    'error',
    'getBeforeSet',
  ],
  'guard-for-in': ['off'],
  'id-denylist': ['off'],
  'id-length': ['off'],
  'id-match': ['off'],
  'init-declarations': ['off'],
  'logical-assignment-operators': [
    'warn',
    'always',
    {
      enforceForIfStatements: true,
    },
  ],
  'max-classes-per-file': [
    'error',
    2,
  ],
  'max-depth': [
    'warn',
    4,
  ],
  'max-lines': [
    'warn',
    {
      max: 300,
      skipBlankLines: true,
      skipComments: true,
    },
  ],
  'max-lines-per-function': [
    'warn',
    {
      max: 50,
      skipBlankLines: true,
      skipComments: true,
      IIFEs: false,
    },
  ],
  'max-nested-callbacks': [
    'error',
    5,
  ],
  'max-params': [
    'warn',
    5,
  ],
  'max-statements': [
    'warn',
    25,
    {
      ignoreTopLevelFunctions: false,
    },
  ],
  'n/callback-return': [
    'warn',
    [
      'callback',
      'cb',
      'done',
      'next',
    ],
  ],
  'n/global-require': ['off'],
  'n/handle-callback-err': [
    'warn',
    '^.*([eE][rR]{2}(?:[oO][rR])?).*$',
  ],
  'n/no-deprecated-api': ['error'],
  'n/no-mixed-requires': [
    'error',
    {
      grouping: false,
      allowCall: true,
    },
  ],
  'n/no-new-require': ['error'],
  'n/no-path-concat': ['error'],
  'n/no-process-env': ['warn'],
  'n/no-process-exit': ['warn'],
  'n/no-restricted-require': ['off'],
  'n/no-sync': [
    'error',
    {
      allowAtRootLevel: false,
    },
  ],
  'n/no-unsupported-features/es-builtins': ['error'],
  'n/no-unsupported-features/es-syntax': ['error'],
  'n/no-unsupported-features/node-builtins': ['error'],
  'n/prefer-node-protocol': ['warn'],
  'new-cap': [
    'error',
    {
      newIsCap: true,
      capIsNew: false,
      properties: true,
    },
  ],
  'no-alert': ['error'],
  'no-array-constructor': ['warn'],
  'no-async-promise-executor': ['error'],
  'no-await-in-loop': ['error'],
  'no-bitwise': ['off'],
  'no-caller': ['error'],
  'no-case-declarations': ['error'],
  'no-class-assign': ['error'],
  'no-compare-neg-zero': ['error'],
  'no-cond-assign': ['warn'],
  'no-console': ['error'],
  'no-const-assign': ['error'],
  'no-constant-binary-expression': [
    'error',
    {
      checkRelationalComparisons: true,
    },
  ],
  'no-constant-condition': [
    'error',
    {
      checkLoops: true,
    },
  ],
  'no-constructor-return': ['error'],
  'no-continue': ['warn'],
  'no-control-regex': ['error'],
  'no-debugger': ['error'],
  'no-delete-var': ['error'],
  'no-div-regex': ['error'],
  'no-dupe-args': ['error'],
  'no-dupe-class-members': ['error'],
  'no-dupe-else-if': ['error'],
  'no-dupe-keys': ['error'],
  'no-duplicate-case': ['error'],
  'no-duplicate-imports': [
    'error',
    {
      includeExports: true,
    },
  ],
  'no-else-return': [
    'error',
    {
      allowElseIf: true,
    },
  ],
  'no-empty': [
    'error',
    {
      allowEmptyCatch: false,
    },
  ],
  'no-empty-character-class': ['error'],
  'no-empty-function': ['warn'],
  'no-empty-pattern': ['error'],
  'no-empty-static-block': ['error'],
  'no-eq-null': ['off'],
  'no-eval': ['error'],
  'no-ex-assign': ['error'],
  'no-extend-native': ['warn'],
  'no-extra-bind': ['error'],
  'no-extra-boolean-cast': ['error'],
  'no-extra-label': ['error'],
  'no-fallthrough': ['warn'],
  'no-func-assign': ['error'],
  'no-global-assign': ['error'],
  'no-implicit-coercion': ['off'],
  'no-implicit-globals': ['error'],
  'no-implied-eval': ['error'],
  'no-import-assign': ['error'],
  'no-inline-comments': ['off'],
  'no-inner-declarations': [
    'error',
    'both',
  ],
  'no-invalid-regexp': ['error'],
  'no-invalid-this': ['warn'],
  'no-irregular-whitespace': [
    'error',
    {
      skipStrings: true,
      skipComments: false,
      skipRegExps: false,
      skipTemplates: true,
    },
  ],
  'no-iterator': ['error'],
  'no-label-var': ['error'],
  'no-labels': ['error'],
  'no-lone-blocks': ['error'],
  'no-lonely-if': ['error'],
  'no-loop-func': ['error'],
  'no-loss-of-precision': ['error'],
  'no-magic-numbers': ['off'],
  'no-misleading-character-class': ['error'],
  'no-multi-assign': ['error'],
  'no-multi-str': ['error'],
  'no-negated-condition': ['warn'],
  'no-nested-ternary': ['error'],
  'no-new': ['off'],
  'no-new-func': ['error'],
  'no-new-native-nonconstructor': ['error'],
  'no-new-wrappers': ['error'],
  'no-nonoctal-decimal-escape': ['error'],
  'no-obj-calls': ['error'],
  'no-object-constructor': ['error'],
  'no-octal': ['error'],
  'no-octal-escape': ['error'],
  'no-param-reassign': ['off'],
  'no-plusplus': ['off'],
  'no-promise-executor-return': ['error'],
  'no-proto': ['error'],
  'no-prototype-builtins': ['off'],
  'no-redeclare': ['error'],
  'no-regex-spaces': ['error'],
  'no-restricted-exports': ['off'],
  'no-restricted-globals': ['off'],
  'no-restricted-imports': ['off'],
  'no-restricted-properties': ['off'],
  'no-restricted-syntax': ['off'],
  'no-return-assign': [
    'error',
    'always',
  ],
  'no-script-url': ['error'],
  'no-self-assign': [
    'error',
    {
      props: true,
    },
  ],
  'no-self-compare': ['error'],
  'no-sequences': ['error'],
  'no-setter-return': ['error'],
  'no-shadow': [
    'off',
    {
      builtinGlobals: true,
      hoist: 'never',
      allow: [],
    },
  ],
  'no-shadow-restricted-names': ['error'],
  'no-sparse-arrays': ['error'],
  'no-template-curly-in-string': ['error'],
  'no-ternary': ['off'],
  'no-this-before-super': ['error'],
  'no-throw-literal': ['error'],
  'no-unassigned-vars': ['error'],
  'no-undef': ['error'],
  'no-undef-init': ['error'],
  'no-undefined': ['off'],
  'no-underscore-dangle': [
    'error',
    {
      allowAfterThis: false,
      allowAfterSuper: false,
      enforceInMethodNames: true,
    },
  ],
  'no-unexpected-multiline': ['error'],
  'no-unmodified-loop-condition': ['error'],
  'no-unneeded-ternary': [
    'error',
    {
      defaultAssignment: true,
    },
  ],
  'no-unreachable': ['error'],
  'no-unreachable-loop': ['error'],
  'no-unsafe-finally': ['error'],
  'no-unsafe-negation': ['error'],
  'no-unsafe-optional-chaining': [
    'error',
    {
      disallowArithmeticOperators: true,
    },
  ],
  'no-unused-expressions': [
    'error',
    {
      allowShortCircuit: true,
      allowTernary: true,
      allowTaggedTemplates: true,
    },
  ],
  'no-unused-labels': ['error'],
  'no-unused-private-class-members': ['error'],
  'no-unused-vars': [
    'error',
    {
      vars: 'all',
      args: 'none',
      ignoreRestSiblings: true,
      caughtErrors: 'none',
    },
  ],
  'no-use-before-define': [
    'error',
    {
      functions: false,
      classes: true,
      variables: false,
    },
  ],
  'no-useless-assignment': ['error'],
  'no-useless-backreference': ['error'],
  'no-useless-call': ['error'],
  'no-useless-catch': ['error'],
  'no-useless-computed-key': ['error'],
  'no-useless-concat': ['error'],
  'no-useless-constructor': ['error'],
  'no-useless-escape': ['error'],
  'no-useless-rename': [
    'error',
    {
      ignoreDestructuring: false,
      ignoreImport: false,
      ignoreExport: false,
    },
  ],
  'no-useless-return': ['error'],
  'no-var': ['error'],
  'no-void': ['error'],
  'no-warning-comments': [
    'warn',
    {
      terms: [
        'todo',
        'fixme',
        'code review',
      ],
      location: 'start',
    },
  ],
  'no-with': ['error'],
  'object-shorthand': [
    'warn',
    'always',
    {
      avoidQuotes: true,
      ignoreConstructors: true,
      avoidExplicitReturnArrows: false,
    },
  ],
  'one-var': [
    'error',
    {
      var: 'always',
      let: 'never',
      const: 'never',
      separateRequires: true,
    },
  ],
  'operator-assignment': [
    'error',
    'always',
  ],
  'prefer-arrow-callback': [
    'warn',
    {
      allowNamedFunctions: false,
      allowUnboundThis: true,
    },
  ],
  'prefer-const': [
    'warn',
    {
      destructuring: 'all',
      ignoreReadBeforeAssign: false,
    },
  ],
  'prefer-destructuring': [
    'warn',
    {
      array: true,
      object: true,
    },
    {
      enforceForRenamedProperties: false,
    },
  ],
  'prefer-exponentiation-operator': ['warn'],
  'prefer-named-capture-group': ['error'],
  'prefer-numeric-literals': ['error'],
  'prefer-object-has-own': ['warn'],
  'prefer-object-spread': ['off'],
  'prefer-promise-reject-errors': [
    'error',
    {
      allowEmptyReject: true,
    },
  ],
  'prefer-regex-literals': ['error'],
  'prefer-rest-params': ['error'],
  'prefer-spread': ['error'],
  'prefer-template': ['error'],
  'preserve-caught-error': ['error'],
  radix: [
    'warn',
    'as-needed',
  ],
  'require-atomic-updates': ['error'],
  'require-await': ['error'],
  'require-unicode-regexp': ['warn'],
  'require-yield': ['error'],
  'sort-imports': [
    'warn',
    {
      ignoreCase: false,
      ignoreMemberSort: false,
      memberSyntaxSortOrder: [
        'none',
        'all',
        'single',
        'multiple',
      ],
    },
  ],
  'sort-keys': [
    'warn',
    'asc',
    {
      caseSensitive: false,
      minKeys: 2,
      natural: true,
    },
  ],
  'sort-vars': [
    'warn',
    {
      ignoreCase: true,
    },
  ],
  strict: [
    'error',
    'safe',
  ],
  'symbol-description': ['warn'],
  'unicode-bom': [
    'error',
    'never',
  ],
  'use-isnan': ['error'],
  'valid-typeof': [
    'error',
    {
      requireStringLiterals: true,
    },
  ],
  'vars-on-top': ['error'],
  yoda: [
    'error',
    'never',
  ],
};

export default [
  {
    name: 'scuba-squad',
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      globals: globals.nodeBuiltin,
    },
    plugins: {
      '@stylistic': stylistic,
      n: node,
    },
    rules,
  },
  {
    name: 'scuba-squad/commonjs',
    files: ['**/*.cjs'],
    languageOptions: {
      sourceType: 'commonjs',
      globals: globals.node,
    },
  },
];