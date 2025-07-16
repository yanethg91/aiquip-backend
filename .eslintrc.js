module.exports = {
  parser: '@typescript-eslint/parser',
  parserOptions: {
    project: './tsconfig.json',
    sourceType: 'module',
  },
  plugins: ['@typescript-eslint/eslint-plugin', 'eslint-plugin-unused-imports'],
  extends: [
    'eslint:recommended',
    'plugin:@typescript-eslint/recommended',
    'plugin:@typescript-eslint/recommended-requiring-type-checking',
    'plugin:prettier/recommended',
  ],
  root: true,
  env: {
    node: true,
    jest: true,
  },
  ignorePatterns: ['.eslintrc.js', '*.seed.*'],
  rules: {
    '@typescript-eslint/naming-convention': [
      'error',
      {
        selector: 'default',
        format: ['camelCase'],
        leadingUnderscore: 'allow',
        trailingUnderscore: 'allow',
      },
      {
        selector: 'variable',
        format: ['camelCase'],
      },
      {
        "selector": "enumMember",
        "format": [
          "UPPER_CASE"
        ],
        "leadingUnderscore": "forbid"
      },
      {
        selector: 'variable',
        modifiers: ['const'],
        format: ['UPPER_CASE', 'snake_case', 'camelCase'],
        leadingUnderscore: 'allow',
        trailingUnderscore: 'allow',
      },
      {
        selector: 'typeLike',
        format: ['PascalCase'],
      },
      {
        "selector": "classProperty",
        "format": [
          "camelCase"
        ]
      },
      {
        "selector": "classProperty",
        "modifiers": [
          "private"
        ],
        "format": [
          "camelCase"
        ],
        "prefix": [
          "_"
        ]
      },
      {
        selector: 'memberLike',
        modifiers: ['private'],
        format: ['camelCase'],
        leadingUnderscore: 'allow',
      },
      {
        "selector": "enumMember",
        "format": [
          "UPPER_CASE"
        ],
        "leadingUnderscore": "forbid"
      },
      {
        selector: 'interface',
        format: ['PascalCase'],
        prefix: ['I'],
      },
    ],
    '@typescript-eslint/member-ordering': 2,
    '@typescript-eslint/no-floating-promises': 0,
    '@typescript-eslint/no-unsafe-member-access': 0,
    '@typescript-eslint/no-unsafe-assignment': 0,
    '@typescript-eslint/lines-between-class-members': [
      2,
      'always',
      {
        exceptAfterSingleLine: true,
      },
    ],
    '@typescript-eslint/restrict-template-expressions': [
      2,
      { allowNullish: true },
    ],
    '@typescript-eslint/explicit-function-return-type': 'warn',
    '@typescript-eslint/no-unsafe-return': 0,
    '@typescript-eslint/no-unsafe-call': 1,
    'no-useless-constructor': 'off',
    '@typescript-eslint/no-useless-constructor': 'warn',
    'no-empty-function':'off',
    '@typescript-eslint/no-empty-function':'warn',
    'no-restricted-imports': [
      "error", {
        "patterns": [
          {
            "group": ["src/**", "./entites.ts"],
            "message": "Las importaciones deben ser relativas"
          }
        ]
      }
    ],
    'no-unused-vars': "off",
    "unused-imports/no-unused-imports": "error",
     "unused-imports/no-unused-vars": [
            "warn",
            {
                "vars": "all",
                "varsIgnorePattern": "^_",
                "args": "after-used",
                "argsIgnorePattern": "^_",
            },
        ]
  },
};
