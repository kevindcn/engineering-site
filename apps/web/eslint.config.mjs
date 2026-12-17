import baseConfig from "@repo/config/eslint/base";

export default [
  ...baseConfig,
  {
    ignores: [".next/**", "next-env.d.ts"],
  },
];

