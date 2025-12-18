module.exports = {
	root: true,
	env: {
		browser: true,
		node: true,
		es2022: true,
	},
	parserOptions: {
		ecmaVersion: 2022,
		sourceType: 'module',
		ecmaFeatures: {
			jsx: true,
		},
	},
	settings: {
		react: {
			version: 'detect',
		},
	},
		extends: ['eslint:recommended', 'plugin:react/recommended'],
		rules: {
			'react/react-in-jsx-scope': 'off',
			'react/prop-types': 'off',
			'no-unused-vars': 'off',
			'react/no-unescaped-entities': 'off',
		},
};
