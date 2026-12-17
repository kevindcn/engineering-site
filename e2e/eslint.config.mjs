import baseConfig from "@repo/config/eslint/base";

export default [
  ...baseConfig,
  {
    ignores: ["playwright-report/**", "test-results/**"],
  },
];

