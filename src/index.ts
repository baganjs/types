import { type PeisarLiquidPlugin } from "peisar-liquid";
import { peisar } from "peisar";
type LocalTheme = {
  type: "local";
  layoutsDir?: string | undefined;
  includesDir?: string | undefined;
  assetsDir?: string | undefined;
  dataDir?: string | undefined;
  sassDir?: string | undefined;
};
type NpmTheme = {
  type: "npm";
  /** Name of theme , that must be same as npm module name. */
  name: string;
  version?: string;
  author?: string;
  layoutsDir?: string | undefined;
  includesDir?: string | undefined;
  assetsDir?: string | undefined;
  dataDir?: string | undefined;
  sassDir?: string | undefined;
};
type ThemeConfig = LocalTheme | NpmTheme;
type DevServer = {
  host?: string;
  port?: number;
};
type Config = {
  title?: string | undefined;
  description?: string | undefined;
  author?: string | undefined;
  baseUrl?: string | undefined;
};
type ResolvedConfig = {
  title: string;
  description: string;
  author: string;
  baseUrl: string;
} & Record<string, any>;
type MarkdownPlugin = {
  type: "markdown";
  fn: (site: ResolvedConfig) => peisar.PeisarPlugin;
};
type LiquidPlugin = {
  type: "liquid";
  fn: (site: ResolvedConfig) => PeisarLiquidPlugin;
};
type SitePluginFactory = (...args: any[]) => MarkdownPlugin | LiquidPlugin;
type SitePlugin = MarkdownPlugin | LiquidPlugin | SitePluginFactory;
type Site = Config & {
  sourceDir?: string | undefined;
  assetsDir?: string | undefined;
  dataDir?: string | undefined;
  outDir?: string | undefined;
  cacheDir?: string | undefined;
  plugins?: SitePlugin[] | undefined;
  theme?: ThemeConfig | undefined;
  devServer?: DevServer | undefined;
  pagefindSearch?: boolean | undefined;
} & Record<string, any>;
export const PackageName = "Bagan SSG";
export type { Site, SitePlugin, ThemeConfig };
