import type { Rule } from "eslint";
export declare const validFlatValues: Rule.RuleModule;
export interface ThestralUIEslintRules {
	"valid-flat-values": Rule.RuleModule;
}
export interface ThestralUIEslintPlugin {
	meta: {
		name: string;
	};
	rules: ThestralUIEslintRules;
}
export declare const rules: ThestralUIEslintRules;
declare const plugin: ThestralUIEslintPlugin;
export default plugin;

//# sourceMappingURL=index.d.ts.map