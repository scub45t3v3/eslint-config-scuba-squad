# eslint-config-scuba-squad
[![Build Status](https://github.com/scub45t3v3/eslint-config-scuba-squad/actions/workflows/main.yml/badge.svg?branch=master)](https://github.com/scub45t3v3/eslint-config-scuba-squad/actions/workflows/main.yml?query=branch%3Amaster)
[![Coverage Status](https://coveralls.io/repos/github/scub45t3v3/eslint-config-scuba-squad/badge.svg?branch=master)](https://coveralls.io/github/scub45t3v3/eslint-config-scuba-squad?branch=master)

## Purpose
Provide a standard shareable extendable ESLint configuration

## Requirements
  * ESLint ^10.6.0
  * Node.js >=22.13.0

ESLint 9 is not supported. For ESLint 8 and below, or `.eslintrc` files, use version 2 of this package.

## Installation
Via [npm](https://www.npmjs.com/)

```
npm install --save-dev eslint eslint-config-scuba-squad
```

## Usage
Install the package in your project and spread it into your
`eslint.config.js` file.

  * [ESLint Configuration](https://eslint.org/docs/latest/use/configure/)
  * [ESLint Combining Configurations](https://eslint.org/docs/latest/use/configure/combine-configs)

```js
import scubaSquad from 'eslint-config-scuba-squad';

export default [
  ...scubaSquad,
  {
    rules: {
      'any-rule': 'you want to override',
    },
  },
];
```

If your project does not set `"type": "module"`, name the file
`eslint.config.mjs`.

This package is an ES module. To load it from an `eslint.config.cjs` file, use
the default export:

```js
const scubaSquad = require('eslint-config-scuba-squad').default;
```

The `@stylistic/eslint-plugin` and `eslint-plugin-n` plugins are installed with
this package, so you do not need to add them yourself.

`.js` and `.mjs` files are linted as ES modules and `.cjs` files as CommonJS.
If your `.js` files are CommonJS, install
[globals](https://www.npmjs.com/package/globals) and add this after
`...scubaSquad`:

```js
{
  files: ['**/*.js'],
  languageOptions: {
    sourceType: 'commonjs',
    globals: globals.node,
  },
},
```

Formatting rules are prefixed with `@stylistic/` and Node.js rules with `n/`.
Update any overrides and `eslint-disable` comments to match, for example
`quotes` is now `@stylistic/quotes`.

The `n/no-unsupported-features` rules report syntax and APIs that the Node.js
versions in your `package.json` `engines.node` field do not support. Without that
field they assume Node.js 16 or later.

## Development
Requires the Node.js versions listed above. Tests use the built-in
[`node:test`](https://nodejs.org/api/test.html) runner and
[`node:assert`](https://nodejs.org/api/assert.html), and coverage comes from
Node.js's built-in coverage, so there are no extra test dependencies.

```
npm install
npm test
```

`npm test` lints the project first, then runs every file in `test/` and
prints a coverage report. It also writes the coverage report to `lcov.info`
for use by editors and coverage services.

`npm run lint` lints the project with this package's own config, loaded from
`eslint.config.js`. Run `npm run lint:fix` to fix what can be fixed
automatically.