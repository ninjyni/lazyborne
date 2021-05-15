module.exports = {
  root: true,

  extends: [
    "plugin:vue/vue3-essential",
    "plugin:prettier/recommended",
    "eslint:recommended",
    "@vue/typescript"
  ],

  parserOptions: {
    parser: "@typescript-eslint/parser"
  }
};
