import { type PeisarLiquidPlugin } from "peisar-liquid";
import { peisar } from "peisar";
type AssetsObject = {
  type: "assets";
  url: string;
  devSlug: string;
  content: Uint8Array<ArrayBufferLike>;
  inputFilePath: string;
  outputFilePath: string;
  mimeType: string;
};
type ScriptObject = {
  type: "script";
  url: string;
  devSlug: string;
  inputFilePath: string;
  outputFilePath: string;
  content: string;
  mimeType: string;
};
type SassCss = {
  type: "sass-css";
  url: string;
  devSlug: string;
  inputFilePath: string;
  outputFilePath: string;
  content: string;
  mimeType: string;
};
type SassCssMap = {
  type: "sass-css-map";
  outputFilePath: string;
  raw: string;
};
type SourceObject = {
  type: "source";
  layout: string;
  url: string;
  devSlug: string;
  inputFilePath: string;
  outputFilePath: string;
  content: string;
  isLiquid: boolean;
  mimeType: string;
};
type TreeNode =
  | SassCss
  | SassCssMap
  | AssetsObject
  | SourceObject
  | ScriptObject;
type Tree = TreeNode[];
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
type LocalPlugin = {
  type: "local";
  async: boolean;
  markdown?: (
    site: ResolvedConfig,
  ) => peisar.PeisarPlugin[] | Promise<peisar.PeisarPlugin[]>;
  liquid?: (
    site: ResolvedConfig,
  ) => PeisarLiquidPlugin | Promise<PeisarLiquidPlugin>;
  hook?: (site: ResolvedConfig, tree: Tree) => Tree | Promise<Tree>;
};
type NpmPlugin = {
  type: "npm";
  name?: string;
  version?: string;
  async: boolean;
  markdown?: (
    site: ResolvedConfig,
  ) => peisar.PeisarPlugin[] | Promise<peisar.PeisarPlugin[]>;
  liquid?: (
    site: ResolvedConfig,
  ) => PeisarLiquidPlugin | Promise<PeisarLiquidPlugin>;
  hook?: (site: ResolvedConfig, tree: Tree) => Tree | Promise<Tree>;
  assetsFiles?: string[];
};
type SitePlugin = LocalPlugin | NpmPlugin;
type SitePluginFactory = (...args: any[]) => SitePlugin;
type BaganPlugin = SitePlugin | SitePluginFactory;

export const Package = "Bagan";
export type {
  BaganPlugin,
  SitePlugin,
  SitePluginFactory,
  ThemeConfig,
  Tree,
  TreeNode,
  LocalPlugin,
  LocalTheme,
  NpmPlugin,
  NpmTheme,
  DevServer,
  Config,
};
