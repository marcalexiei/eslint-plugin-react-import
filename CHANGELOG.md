# eslint-plugin-react-import

## 4.0.0

### 💥 Breaking changes

- Drop support for ESLint 9 and require Node.js `^20.19 || ^22.13 || >=24`, as ESLint 10 does ([#159](https://github.com/marcalexiei/eslint-plugin-react-import/pull/159) by [@marcalexiei](https://github.com/marcalexiei))

- Publish ESM only; CommonJS configs can still load the package through `require()`, under `.default` ([#159](https://github.com/marcalexiei/eslint-plugin-react-import/pull/159) by [@marcalexiei](https://github.com/marcalexiei))

## 3.0.1

### ⚡️ Performance

- Exit early in the identifier listener ([#151](https://github.com/marcalexiei/eslint-plugin-react-import/pull/151) by [@marcalexiei](https://github.com/marcalexiei))

### 🧹 Chores

- Declare Node.js 26 support in `engines` ([#136](https://github.com/marcalexiei/eslint-plugin-react-import/pull/136) by [@marcalexiei](https://github.com/marcalexiei))

## 3.0.0

### 💥 Breaking changes

- `eslint` 8 and legacy `.eslintrc` config support have been removed ([#126](https://github.com/marcalexiei/eslint-plugin-react-import/pull/126) by [@marcalexiei](https://github.com/marcalexiei))
  - The plugin now requires ESLint 9 or 10.
  - Legacy `.eslintrc` configuration is no longer supported — use `eslint.config.js` (flat config) instead

### ✨ Features

- Support `eslint` v10 ([#126](https://github.com/marcalexiei/eslint-plugin-react-import/pull/126) by [@marcalexiei](https://github.com/marcalexiei))

### 🧹 Chores

- Migrate to `changesets` v3 ([#128](https://github.com/marcalexiei/eslint-plugin-react-import/pull/128) by [@marcalexiei](https://github.com/marcalexiei))

## 2.1.0

### ✨ Features

- **consistent-syntax:** Add new `named` option ([#122](https://github.com/marcalexiei/eslint-plugin-react-import/pull/122) by [@marcalexiei](https://github.com/marcalexiei))

  The rule automatically allows namespace imports (`import * as React`) when they are used to access dev-only React APIs such as `captureOwnerStack`, which [cannot be safely imported by name](https://react.dev/reference/react/captureOwnerStack#captureownerstack-is-not-available) in files bundled for both production and development.

## 2.0.1

### 🧹 Chores

- Enable trusted publising ([`326b353`](https://github.com/marcalexiei/eslint-plugin-react-import/commit/326b353845939c2ba0db4f4904d5f1670c146598) by [@marcalexiei](https://github.com/marcalexiei))

## 2.0.0

### 💥 Breaking changes

- Remove node 18 support ([`3828056`](https://github.com/marcalexiei/eslint-plugin-react-import/commit/3828056bbd2f1305362aabe7320fe8d2e415e08f) by [@marcalexiei](https://github.com/marcalexiei))

### ✨ Features

- Add support for Node 24 ([`0e99e9e`](https://github.com/marcalexiei/eslint-plugin-react-import/commit/0e99e9e6721a209ca73550ecbcdde135fc43357d) by [@marcalexiei](https://github.com/marcalexiei))

- **consistent-syntax:** Update rule meta to match new recommendations ([`364826f`](https://github.com/marcalexiei/eslint-plugin-react-import/commit/364826f2b44d58a4b4dd9b9adaf4fb320f4c9416) by [@marcalexiei](https://github.com/marcalexiei))

## 1.1.1

### 🔧 Other

- Add provenance to published releases ([`3508675`](https://github.com/marcalexiei/eslint-plugin-react-import/commit/35086756b20d11b1faced0480dc036d601fd78f8) by [@marcalexiei](https://github.com/marcalexiei))

## 1.1.0

### ✨ Features

- Add support for ESLint 8 ([#16](https://github.com/marcalexiei/eslint-plugin-react-import/pull/16) by [@marcalexiei](https://github.com/marcalexiei))

## 1.0.0

### ✨ Features

- Initial release ([`d7bc0ef`](https://github.com/marcalexiei/eslint-plugin-react-import/commit/d7bc0ef142c3b35984defdb20bc0e43faf64cf0e) by [@marcalexiei](https://github.com/marcalexiei))
