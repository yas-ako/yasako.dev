import type { SatteriResolvedOptions } from "@astrojs/markdown-satteri";

export const wrapTextLinks = {
  name: "wrap-text-links",
  element: {
    filter: ["a"],
    visit(node) {
      // 画像やコードなど、独自の装飾を持つ要素はそのまま残す。
      if (!node.children.length || !node.children.every((child) => child.type === "text")) {
        return;
      }

      return {
        ...node,
        properties: { ...node.properties, "data-wipe": "" },
        children: [{ type: "element", tagName: "span", properties: {}, children: node.children }],
      };
    },
  },
} satisfies SatteriResolvedOptions["hastPlugins"][number];
