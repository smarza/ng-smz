module.exports = {
    "root": true,
    "env": {
        "browser": true,
        "es6": true,
        "node": true
    },
    "parser": "@typescript-eslint/parser",
    "parserOptions": {
        "sourceType": "module",
        "warnOnUnsupportedTypeScriptVersion": false,
        "project": [
            "./e2e/tsconfig.eslint.json",
            "./projects/demos/tsconfig.app.eslint.json",
            "./projects/ngx-smz-ui/tsconfig.lib.json",
            "./projects/ngx-smz-ui/tsconfig.spec.json",
            "./projects/ngx-smz-ui-layout/tsconfig.lib.json",
            "./projects/ngx-smz-ui-kit/tsconfig.lib.json",
            "./projects/ngx-smz-ui-kit/tsconfig.spec.json",
            "./projects/athena/tsconfig.app.eslint.json",
            "./projects/hephaestus/tsconfig.app.eslint.json"
        ],
        "tsconfigRootDir": __dirname
    },
    "ignorePatterns": [
        ".eslintrc.js"
    ],
    extends: [
        'eslint:recommended',
        'plugin:@typescript-eslint/recommended',
    ],
    "plugins": [
        "@typescript-eslint",
        "@angular-eslint",
        "import",
        "local-rules"
    ],
    "rules": {
        "local-rules/no-unknown-member-access": "error",
        "@angular-eslint/component-class-suffix": "error",
        "@angular-eslint/component-selector": "off",
        "@angular-eslint/directive-class-suffix": "error",
        "@angular-eslint/directive-selector": [
            "error",
            {
                "type": "attribute",
                "prefix": ["fury", "smz"],
                "style": "camelCase"
            }
        ],
        "@angular-eslint/no-input-rename": "error",
        "@angular-eslint/no-output-on-prefix": "error",
        "@angular-eslint/no-output-rename": "error",
        "@angular-eslint/use-pipe-transform-interface": "error",
        "@angular-eslint/use-lifecycle-interface": "error",
        "@typescript-eslint/no-namespace": "off",
        "@typescript-eslint/typedef": [
            "error",
            {
                "parameter": true
            }
        ],
        "@typescript-eslint/explicit-module-boundary-types": "error",
        "@typescript-eslint/explicit-function-return-type": [
            "error",
            {
                "allowConciseArrowFunctionExpressionsStartingWithVoid": true
            }
        ],
        "@typescript-eslint/no-unused-vars": "error",
        "@typescript-eslint/no-unsafe-assignment": "error",
        "@typescript-eslint/no-unsafe-member-access": "error",
        "@typescript-eslint/no-unsafe-call": "error",
        "@typescript-eslint/no-unsafe-return": "error",
        "@typescript-eslint/consistent-type-definitions": "error",
        // note you must disable the base rule as it can report incorrect errors
        "dot-notation": "off",
        "@typescript-eslint/dot-notation": "off",
        "@typescript-eslint/explicit-member-accessibility": [
            "error",
            {
                "accessibility": "explicit",
                overrides: {
                    constructors: 'no-public',
                }
            }
        ],
        // Formatação: regras @typescript-eslint/indent e member-delimiter-style foram removidas no v8.
        // Usamos as regras base do ESLint para manter o estilo.
        "indent": ["error", 2, { "MemberExpression": "off" }],
        "@typescript-eslint/naming-convention": [
            "error",
            {
                "selector": "enum",
                "format": ["PascalCase", "UPPER_CASE"]
            }
        ],
        "@typescript-eslint/no-empty-function": "off",
        "@typescript-eslint/no-empty-interface": "off",
        "@typescript-eslint/no-inferrable-types": [
            "error",
            {
                "ignoreParameters": true
            }
        ],
        "@typescript-eslint/no-misused-new": "error",
        "@typescript-eslint/no-non-null-assertion": "error",
        // note you must disable the base rule as it can report incorrect errors
        "no-unused-expressions": "off",
        "@typescript-eslint/no-unused-expressions": "error",
        "@typescript-eslint/prefer-function-type": "error",
        // quotes e semi: regras @typescript-eslint foram removidas no v8; usamos as regras base.
        "quotes": ["error", "single"],
        "semi": ["error", "always"],
        "@typescript-eslint/unified-signatures": "error",
        // type-annotation-spacing e brace-style foram removidas no @typescript-eslint v8; usamos regra base.
        "brace-style": ["error", "stroustrup", { "allowSingleLine": true }],
        // note you must disable the base rule as it can report incorrect errors
        "no-useless-constructor": "off",
        "@typescript-eslint/no-useless-constructor": "error",
        // note you must disable the base rule as it can report incorrect errors
        "no-shadow": "off",
        "@typescript-eslint/no-shadow": [
            "error",
            {
                "hoist": "all"
            }
        ],
        "arrow-body-style": "error",
        "constructor-super": "error",
        "curly": [
            "error",
            "multi-line"
        ],
        "eol-last": "off",
        "eqeqeq": [
            "error",
            "always",
            {
                "null": "ignore"
            }
        ],
        "guard-for-in": "error",
        "id-blacklist": "off",
        "id-match": "off",
        "import/no-deprecated": "error",
        "max-len": [
            "error",
            {
                "code": 240
            }
        ],
        "no-bitwise": "error",
        "no-caller": "error",
        "no-console": "error",
        "no-debugger": "error",
        "no-empty": "off",
        "no-eval": "error",
        "no-fallthrough": "error",
        "no-new-wrappers": "error",
        "no-restricted-imports": [
            "error",
            "rxjs/Rx"
        ],
        "no-throw-literal": "error",
        "no-trailing-spaces": "warn",
        "no-multi-spaces": "error",
        "no-undef-init": "error",
        "no-underscore-dangle": "error",
        "no-unused-labels": "error",
        "no-var": "error",
        "prefer-const": "error",
        "radix": "error",
        "spaced-comment": [
            "error",
            "always",
            {
                "markers": [
                    "/"
                ]
            }
        ]
    },
    "overrides": [
        {
            "files": ["e2e/**/*.ts"],
            "rules": {
                "@typescript-eslint/no-unsafe-assignment": "off",
                "@typescript-eslint/no-unsafe-member-access": "off",
                "@typescript-eslint/no-unsafe-call": "off",
                "@typescript-eslint/no-unsafe-return": "off",
                // Playwright specs: boundingBox()/textContent() return nullable values that the spec has just asserted on; `!` is the idiomatic form there.
                "@typescript-eslint/no-non-null-assertion": "off"
            }
        },
        {
            // Layout shell components keep their PrimeNG template names (AppLayout, AppTopbar, ...); AppLayout and AppFloatingConfigurator are public API, so the suffix rule would force a breaking rename.
            "files": ["projects/ngx-smz-ui-layout/src/lib/layout/component/*.ts"],
            "rules": {
                "@angular-eslint/component-class-suffix": "off"
            }
        },
        {
            "files": ["projects/athena/**/*.ts", "projects/hephaestus/**/*.ts"],
            "rules": {
                "local-rules/no-unknown-member-access": "off",
                "@typescript-eslint/no-unsafe-assignment": "off",
                "@typescript-eslint/no-unsafe-member-access": "off",
                "@typescript-eslint/no-unsafe-call": "off",
                "@typescript-eslint/no-unsafe-return": "off",
                "@typescript-eslint/explicit-module-boundary-types": "off",
                "@typescript-eslint/explicit-function-return-type": "off",
                "@typescript-eslint/typedef": "off",
                "@typescript-eslint/explicit-member-accessibility": "off",
                "@typescript-eslint/no-non-null-assertion": "off"
            }
        }
    ]
};
