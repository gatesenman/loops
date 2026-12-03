import type { AssetDraft, LoopPayload } from "../types/asset";

// 标识：保留各语言的字母和数字（中文标题不能被清空成 ""），去掉标点，空白变连字符，首尾连字符裁掉。
export function slugify(title: string): string {
  return title
    .toLowerCase()
    .trim()
    .replace(/[^\p{L}\p{N}_\s-]/gu, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function emptyLoopDraft(): AssetDraft {
  return {
    kind: "loop",
    title: "",
    slug: "",
    description: "",
    category: "",
    tags: [],
    visibility: "private",
    version: "1.0.0",
    variables: [],
    triggers: [],
    scope: { appliesTo: ["all"] },
    payload: {
      goal: "",
      instructions: "",
      stopCondition: "",
      maxIterations: 10,
    } as LoopPayload,
  };
}
