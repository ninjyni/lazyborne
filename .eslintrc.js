module.exports = {
  root: true,

  extends: [
    "plugin:vue/vue3-essential",
    "plugin:prettier/recommended",
    "eslint:recommended",
    "@vue/typescript"
  ],

  rules: {
    'prettier/prettier': [
      'warn',
      {
        trailingComma: 'none',
        printWidth: 120
      }
    ]
  },

  parserOptions: {
    parser: "@typescript-eslint/parser"
  }
};
