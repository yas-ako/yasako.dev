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

export const works: Work[] = [
  {
    title: "traQ",
    description:
      "デジタル創作同好会traPで運用する、サークル内製コミュニケーションツールです。主にフロントエンドの開発を担当しています。",
    category: "Webアプリケーション",
    period: "2025 – 2026",
    url: "https://github.com/traPtitech/traQ_S-UI",
    thumbnail: traq,
  },
  {
    title: "BasiQ UI",
    description:
      "traQのデザインをもとにしたVueのUIコンポーネントライブラリです。ハッカソンで開発しました。ヘッドレスUIライブラリであるReka UIをベースにしています。",
    category: "UIライブラリ",
    period: "2026",
    url: "https://github.com/traP-jp/basiq-ui",
    thumbnail: basiqUi,
  },
  {
    title: "yasako.dev",
    description: "このWebサイトです",
    category: "Webサイト",
    period: "2025 – 2026",
    url: "https://github.com/yas-ako/yasako.dev",
  },
  {
    title: "traP TechBook 3",
    description:
      "技術書典20で頒布した、traPの技術同人誌です。様々な分野の記事が掲載されています。「Vivliostyle で作る技術同⼈誌」を寄稿しつつ、実際に冊子の組版を行いました。",
    category: "技術同人誌",
    period: "2026",
    url: "https://techbookfest.org/product/vW6kAccewYr47LwJQJn28V",
    thumbnail: techbook,
  },
];
