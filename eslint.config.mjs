import tsParser from "@typescript-eslint/parser";

export default [
  { ignores: ["dist/**", "coverage/**", "node_modules/**", ".worktrees/**"] },
  {
    files: ["src/**/*.ts", "tests/**/*.ts"],
    languageOptions: { parser: tsParser, sourceType: "module" },
  },
];
