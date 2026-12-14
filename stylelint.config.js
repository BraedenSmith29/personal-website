export default {
    extends: ['stylelint-config-recess-order'],
    overrides: [{ files: ['*.svelte', '**/*.svelte'], customSyntax: 'postcss-html' }],
};
