import type { MetadataRoute } from "next";

const baseUrl = "https://sumeshbuilds.me";

type Route = {
  path: string;
  priority: number;
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
  images?: string[];
};

const routes: Route[] = [
  { path: "", priority: 1.0, changeFrequency: "weekly" },
  { path: "/work", priority: 0.9, changeFrequency: "weekly" },
  { path: "/about", priority: 0.8, changeFrequency: "monthly" },
  { path: "/contact", priority: 0.8, changeFrequency: "monthly" },
  { path: "/playground", priority: 0.6, changeFrequency: "monthly" },
  {
    path: "/work/spampilot",
    priority: 0.7,
    changeFrequency: "monthly",
    images: [`${baseUrl}/images/spampilot.png`],
  },
  {
    path: "/work/rlc-abacus",
    priority: 0.7,
    changeFrequency: "monthly",
    images: [`${baseUrl}/images/rlc.png`],
  },
  {
    path: "/work/phytoai",
    priority: 0.7,
    changeFrequency: "monthly",
    images: [`${baseUrl}/images/phytoai.png`],
  },
  {
    path: "/work/invoicefeecalc",
    priority: 0.7,
    changeFrequency: "monthly",
    images: [`${baseUrl}/images/invoice.png`],
  },
  {
    path: "/work/devance-creator",
    priority: 0.7,
    changeFrequency: "monthly",
    images: [`${baseUrl}/images/creatoe.png`],
  },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return routes.map((route) => ({
    url: `${baseUrl}${route.path}`,
    lastModified,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
    ...(route.images ? { images: route.images } : {}),
  }));
}
