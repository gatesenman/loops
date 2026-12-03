// {{变量}} 占位符的统一写法：变量名允许任意语言的字母/数字以及 _ . -，
// 这样中文变量 {{主题}} 也能被识别、填充和校验（此前只认 ASCII 的 \w）。
export const PLACEHOLDER_NAME = "[\\p{L}\\p{N}_.-]+";

export function placeholderRegex(): RegExp {
  return new RegExp(`\\{\\{\\s*(${PLACEHOLDER_NAME})\\s*\\}\\}`, "gu");
}

export function isValidVariableName(name: string): boolean {
  return new RegExp(`^${PLACEHOLDER_NAME}$`, "u").test(name);
}
