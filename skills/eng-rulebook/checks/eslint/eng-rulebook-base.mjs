// ESLint flat-config fragment for references/type-safety.md TS1 to TS3. A FRAGMENT, not a config:
// add it to the repo's own config, which keeps files/ignores/parserOptions. Every rule traces to a
// line of the standard; a judgement call is set to "warn" and says so.
//
// Usage (eslint.config.mjs):
//   import { defineConfig } from 'eslint/config'
//   import tseslint from 'typescript-eslint'
//   import { engRulebookTypeSafety, engRulebookLinterOptions } from './.claude/skills/eng-rulebook/checks/eslint/eng-rulebook-base.mjs'
//   export default defineConfig([
//     tseslint.configs.recommendedTypeChecked,   // one compatible project choice
//     { languageOptions: { parserOptions: { projectService: true } } },
//     engRulebookTypeSafety,
//     engRulebookLinterOptions,
//   ])
//
// Type-aware analysis is required; the parser and typescript-eslint version stay the repo's choice.
// ESLint 10 looks up eslint.config.* per linted file's directory: a package with its own config
// does not inherit this fragment unless that config imports it. With TypeScript 7 installed, the
// rules need TypeScript 6 as `typescript` ("npm:@typescript/typescript6@^6.0.2") until
// typescript-eslint supports 7. arrayLiteralTypeAssertions is present in typescript-eslint 8.44; the
// release that added it is unconfirmed, so delete that option if an older version rejects it.

export const engRulebookTypeSafety = {
  name: 'eng-rulebook/type-safety',
  rules: {
    // type-safety.md TS1/TS2: `no-explicit-any` at error.
    '@typescript-eslint/no-explicit-any': 'error',

    // The no-unsafe-* family. These are what make `any` expensive rather than merely present:
    // an `any` that never flows anywhere is harmless, and these catch the flow.
    '@typescript-eslint/no-unsafe-assignment': 'error',
    '@typescript-eslint/no-unsafe-member-access': 'error',
    '@typescript-eslint/no-unsafe-call': 'error',
    '@typescript-eslint/no-unsafe-return': 'error',
    '@typescript-eslint/no-unsafe-argument': 'error',

    // Kills `{} as T` — the emptiest claim available. Pairs with the semgrep rule of the same
    // name, which catches it in files ESLint is not configured to type-check.
    '@typescript-eslint/consistent-type-assertions': ['error', {
      assertionStyle: 'as',
      objectLiteralTypeAssertions: 'never',
      arrayLiteralTypeAssertions: 'never',   // `[] as Item[]`, the same empty claim
    }],

    // comment-standard.md COM1: a bare suppression directive is a defect — the reason string is
    // the only record of why the rule is off.
    '@typescript-eslint/ban-ts-comment': ['error', {
      'ts-expect-error': 'allow-with-description',
      'ts-ignore': true,          // forbidden outright; use ts-expect-error, which fails when stale
      'ts-nocheck': true,
      'ts-check': false,
      minimumDescriptionLength: 10,
    }],

    // type-safety.md TS4: a new union member must not fall through a switch silently.
    '@typescript-eslint/switch-exhaustiveness-check': ['error', { considerDefaultExhaustiveForUnions: true }],

    // WARN, deliberately: a non-null assertion can honestly express an invariant the compiler
    // cannot see; erroring on all of them breeds suppression comments instead of better types.
    '@typescript-eslint/no-non-null-assertion': 'warn',

    // resilience.md RES1: an unhandled promise and a thrown non-Error both lose the failure.
    '@typescript-eslint/no-floating-promises': 'error',
    // An un-awaited Promise in an `if` is always truthy: a spend check written that way never fires.
    // Async event handlers stay allowed.
    '@typescript-eslint/no-misused-promises': ['error', { checksVoidReturn: { attributes: false } }],
    '@typescript-eslint/only-throw-error': 'error',
  },
}

// comment-standard.md COM1: a disable directive that suppresses nothing is an error (default: warn).
export const engRulebookLinterOptions = {
  name: 'eng-rulebook/linter-options',
  linterOptions: { reportUnusedDisableDirectives: 'error' },
}

// Some negative tests deliberately construct invalid values; scope overrides to actual need. Spread this AFTER the
// fragment above. The path list is a starting point — a repo owns its own test glob.
export const engRulebookTypeSafetyTestOverrides = {
  name: 'eng-rulebook/type-safety-tests',
  files: ['**/*.test.ts', '**/*.test.tsx', '**/*.spec.ts', '**/*.spec.tsx', '**/test/**', '**/__tests__/**'],
  rules: {
    '@typescript-eslint/no-explicit-any': 'off',
    '@typescript-eslint/no-unsafe-assignment': 'off',
    '@typescript-eslint/no-unsafe-member-access': 'off',
    '@typescript-eslint/consistent-type-assertions': 'off',
    '@typescript-eslint/no-non-null-assertion': 'off',
  },
}

export default [engRulebookTypeSafety, engRulebookTypeSafetyTestOverrides]
