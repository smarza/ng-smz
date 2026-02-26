'use strict';

const ts = require('typescript');

/**
 * ESLint rule: report member access on values typed as `unknown`.
 * Complements @typescript-eslint/no-unsafe-member-access (which only covers `any`).
 */
module.exports = {
    meta: {
        type: 'problem',
        docs: {
            description: 'Disallow member access on a value with type `unknown`',
            recommended: true,
            requiresTypeChecking: true,
        },
        messages: {
            unknownMemberAccess:
                "Property '{{property}}' does not exist on type 'unknown'. " +
                'Narrow the type or use a type assertion before accessing properties.',
        },
        schema: [],
    },
    create(context) {
        const parserServices = context.parserServices;

        if (!parserServices?.getTypeAtLocation) {
            return {};
        }

        const unknownFlag = ts.TypeFlags.Unknown;

        if (unknownFlag === undefined) {
            return {};
        }

        return {
            MemberExpression(node) {
                if (node.optional) {
                    return;
                }

                const type = parserServices.getTypeAtLocation(node.object);

                if (!type) {
                    return;
                }

                const flags = type.getFlags ? type.getFlags() : 0;
                const isUnknown = (flags & unknownFlag) !== 0;

                if (!isUnknown) {
                    return;
                }

                const propertyName =
                    node.computed ?
                        context.getSourceCode().getText(node.property) :
                        node.property.name;

                context.report({
                    node: node.property,
                    messageId: 'unknownMemberAccess',
                    data: {
                        property: node.computed ? `[${propertyName}]` : propertyName,
                    },
                });
            },
        };
    },
};
