import js from "@eslint/js";

export default [
    {
        ...js.configs.recommended,
        languageOptions: {
            ecmaVersion: "latest",
            sourceType: "module",
            globals: {
                window: "readonly",
                document: "readonly",
            },
        },
        rules: {
            semi: ["warn", "always"],
            quotes: ["warn", "double"],
        },
    },
];
