import type { ImageMetadata } from "astro";

import basiqUi from "../assets/img/works/basiq-ui.png";
import techbook from "../assets/img/works/trap-techbook-3.jpg";
import traq from "../assets/img/works/traq.png";

interface Work {
  title: string;
  description: string;
  category: string;
  period: string;
  url: string;
  thumbnail?: ImageMetadata;
}

// 説明文は公開前に確認するためのサンプル。
export const works: Work[] = [
  {
    title: "traQ",
    description: "説明文",
    category: "Webアプリケーション",
    period: "2025 – 2026",
    url: "https://github.com/traPtitech/traQ_S-UI",
    thumbnail: traq,
  },
  {
    title: "BasiQ UI",
    description: "説明文",
    category: "UIライブラリ",
    period: "2026",
    url: "https://github.com/traP-jp/basiq-ui",
    thumbnail: basiqUi,
  },
  {
    title: "yasako.dev",
    description: "説明文",
    category: "Webサイト",
    period: "2025 – 2026",
    url: "https://github.com/yas-ako/yasako.dev",
  },
  {
    title: "traP TechBook 3",
    description: "説明文",
    category: "技術同人誌",
    period: "2026",
    url: "https://techbookfest.org/product/vW6kAccewYr47LwJQJn28V",
    thumbnail: techbook,
  },
];
