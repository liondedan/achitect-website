import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = [
  { ignores: [".next/**", "out/**", "coverage/**", "next-env.d.ts"] },
  ...nextVitals,
  ...nextTs,
  {
    files: ["*.config.js", "jest.setup.js", "__mocks__/**"],
    rules: { "@typescript-eslint/no-require-imports": "off" },
  },
];

export default eslintConfig;
