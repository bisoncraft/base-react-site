// Configuration for eslint-config-standard-with-typescript
module.exports = {
  // Use the standard-with-typescript configuration
  extends: 'standard-with-typescript',
  // Specify the project root and the files to lint
  parserOptions: {
    project: './tsconfig.json', // Required to use TypeScript specific rules
    sourceType: 'module',
    // We explicitly set the files here to avoid issues with non-TS files
    files: ['src/**/*.ts', 'src/**/*.tsx']
  },
  // Environment settings
  env: {
    browser: true,
    es2020: true,
    node: true
  },
  // Custom rules or overrides go here
  rules: {
    // Example: Allow React components to be named in PascalCase
    "@typescript-eslint/consistent-type-definitions": "off",
    // Example: Allow named exports in TSX files
    "import/export": "off",
    // Standard doesn't like relative paths, but for a small app it's fine
    "@typescript-eslint/explicit-function-return-type": "off",
    "@typescript-eslint/no-floating-promises": "off"
  }
}
