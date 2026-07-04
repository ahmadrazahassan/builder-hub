import type { NextConfig } from "next";
import createMDX from "@next/mdx";

const nextConfig: NextConfig = {
  // Allow MDX files to participate as routes/content modules.
  pageExtensions: ["ts", "tsx", "js", "jsx", "md", "mdx"],
  images: {
    formats: ["image/avif", "image/webp"],
  },
};

type MDXConfig = NonNullable<Parameters<typeof createMDX>[0]>;

const withMDX = createMDX({
  options: {
    // Turbopack (Next 16's default build engine) requires loader options to be
    // serializable, so remark plugins are referenced by string name rather than
    // imported functions. unified's TS types only model the function form, hence
    // the localized cast.
    remarkPlugins: [["remark-gfm"]],
  } as unknown as MDXConfig["options"],
});

export default withMDX(nextConfig);
