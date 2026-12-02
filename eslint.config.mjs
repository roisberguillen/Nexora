import js from "@eslint/js";
import globals from "globals";
import reactHooks from "eslint-plugin-react-hooks";
import reactRefresh from "eslint-plugin-react-refresh";
import tseslint from "typescript-eslint";

export default tseslint.config(
  {
    ignores: [
      "**/dist/**",
      "**/coverage/**",
      "**/node_modules/**",
      "**/src-tauri/target/**",
      "**/src-tauri/gen/**",
      ".codex/tools/**",
      "design/mockup/stitch/code.html",
      "playwright-report/**",
      "test-results/**",
    ],
  },
  {
    ...js.configs.recommended,
    files: ["**/*.{js,mjs,cjs}"],
    languageOptions: {
      globals: globals.node,
    },
  },
  {
    files: [".agents/skills/design-taste-frontend/assets/**/*.js"],
    languageOptions: {
      globals: {
        ...globals.browser,
        gsap: "readonly",
        ScrollTrigger: "readonly",
        SplitText: "readonly",
        Lenis: "readonly",
      },
    },
  },
  {
    files: [".agents/skills/design-taste-frontend/scripts/**/*.mjs"],
    languageOptions: {
      globals: {
        ...globals.node,
        ...globals.browser,
        gsap: "readonly",
        ScrollTrigger: "readonly",
        SplitText: "readonly",
        Lenis: "readonly",
      },
    },
  },
  {
    files: [".agents/**/*.{js,mjs,cjs}"],
    rules: {
      "no-empty": ["error", { allowEmptyCatch: true }],
    },
  },
  ...tseslint.configs.recommended.map((configuration) => ({
    ...configuration,
    files: ["**/*.{ts,tsx}"],
  })),
  {
    files: ["**/*.{ts,tsx}"],
    languageOptions: {
      globals: {
        ...globals.browser,
        ...globals.node,
      },
    },
    plugins: {
      "react-hooks": reactHooks,
    },
    rules: {
      "react-hooks/exhaustive-deps": "error",
      "react-hooks/rules-of-hooks": "error",
    },
  },
  {
    files: ["apps/web/src/**/*.{ts,tsx}"],
    plugins: {
      "react-refresh": reactRefresh,
    },
    rules: {
      "react-refresh/only-export-components": ["warn", { allowConstantExport: true }],
    },
  },
);
