import {ESLint} from 'eslint';
import assert from 'node:assert/strict';
import config from '../eslint.config.js';
import {describe, it} from 'node:test';

const [base, commonjs] = config;

const lint = async (code, filePath = 'example.js') => {
  const eslint = new ESLint({
    overrideConfigFile: true,
    overrideConfig: config,
  });
  const [result] = await eslint.lintText(code, {filePath});

  return result;
}; // end lint

const ruleIds = ({messages}) => {
  return messages.map(({ruleId}) => {
    return ruleId;
  });
}; // end ruleIds

describe('eslint-config-scuba-squad', () => {
  it('should be a flat config array', () => {
    assert.ok(Array.isArray(config));
    assert.equal(config.length, 2);
  }); // end it

  describe('#languageOptions', () => {
    it('should target es modules with node globals', () => {
      assert.equal(base.languageOptions.ecmaVersion, 'latest');
      assert.equal(base.languageOptions.sourceType, 'module');
      assert.ok(Object.hasOwn(base.languageOptions.globals, 'process'));
    }); // end it

    it('should treat .cjs files as commonjs', async () => {
      assert.equal(commonjs.languageOptions.sourceType, 'commonjs');

      const result = await lint(
        '\'use strict\';\n\nmodule.exports = require(\'a\');',
        'example.cjs'
      );

      assert.deepEqual(result.messages, []);
    }); // end it

    it('should parse modern syntax', async () => {
      const result = await lint('export default process?.env ?? null;');

      assert.ok(!result.messages.some(({fatal}) => {
        return fatal;
      }));
    }); // end it
  }); // end describe #languageOptions

  describe('#rules', () => {
    it('should be an object hash', () => {
      assert.equal(typeof base.rules, 'object');
      assert.ok(Object.keys(base.rules).length > 0);
    }); // end it

    it('should accept conforming code', async () => {
      const result = await lint('export default {a: 1};');

      assert.deepEqual(result.messages, []);
    }); // end it

    it('should report core, stylistic and node violations', async () => {
      const result = await lint('var a = "b"\nprocess.exit(a);');
      const ids = ruleIds(result);

      assert.ok(ids.includes('no-var'));
      assert.ok(ids.includes('@stylistic/quotes'));
      assert.ok(ids.includes('@stylistic/semi'));
      assert.ok(ids.includes('n/no-process-exit'));
    }); // end it

    it('should limit the items in single line lists', async () => {
      const valid = [
        'export default [1, 2, 3, 4];',
        'export default {a: 1, b: 2};',
      ];
      const invalid = [
        'export default [1, 2, 3, 4, 5];',
        'export default {a: 1, b: 2, c: 3};',
        'export default [ 1 ];',
      ];
      const passed = await Promise.all(valid.map((code) => {
        return lint(code);
      }));
      const failed = await Promise.all(invalid.map((code) => {
        return lint(code);
      }));

      for (const {messages} of passed) {
        assert.deepEqual(messages, []);
      } // end for

      for (const result of failed) {
        assert.ok(ruleIds(result).includes('@stylistic/list-style'));
      } // end for
    }); // end it

    it('should report features unsupported by engines', async () => {
      const result = await lint(
        'import {glob} from \'node:fs/promises\';\n\nexport default glob;'
      );

      assert.ok(ruleIds(result).includes('n/no-unsupported-features/node-builtins'));
    }); // end it

    it('should not use deprecated rules', async () => {
      const result = await lint('export default 1;');

      assert.deepEqual(result.usedDeprecatedRules, []);
    }); // end it
  }); // end describe #rules
}); // end describe eslint-config-scuba-squad