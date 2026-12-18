import * as path from 'node:path';
import { readFileSync } from 'node:fs';
import { pluginTailwindcss } from '@rsbuild/plugin-tailwindcss';
import { defineConfig } from '@rspress/core';
import { pluginApiDocgen } from '@rspress/plugin-api-docgen';
import { pluginPreview } from '@rspress/plugin-preview';

const PKG_NAME = '@jswork/react-ant-calls';
const pkg = JSON.parse(readFileSync(path.join(__dirname, 'package.json'), 'utf8'));
// 部署到 Pages 项目页时把 DOC_BASE 设成 '/<repo-name>/'（对应 Rspress 的 base）
const BASE = process.env.DOC_BASE || '/';

export default defineConfig({
  root: path.join(__dirname, '__sites__'),
  title: 'react-ant-calls',
  lang: 'zh',
  base: BASE,
  head: [
    ['link', { rel: 'manifest', href: `${BASE}manifest.webmanifest` }],
    ['link', { rel: 'icon', type: 'image/png', href: `${BASE}icon-192.png` }],
    ['link', { rel: 'apple-touch-icon', href: `${BASE}icon-192.png` }],
    ['meta', { name: 'theme-color', content: '#0b1020' }],
    ['meta', { name: 'mobile-web-app-capable', content: 'yes' }],
    ['meta', { name: 'apple-mobile-web-app-capable', content: 'yes' }],
    ['meta', { name: 'apple-mobile-web-app-status-bar-style', content: 'black-translucent' }],
    ['meta', { name: 'apple-mobile-web-app-title', content: 'react-ant-calls' }],
  ],
  globalUIComponents: [path.join(__dirname, '__sites__/_pwa-update.tsx')],
  globalStyles: path.join(__dirname, '__sites__/tailwind.css'),
  builderConfig: {
    server: {
      port: 4321,
    },
    plugins: [pluginTailwindcss()],
    source: {
      // antd 5 静态 message/notification 依赖独立 React root；React 19 移除了
      // react-dom 顶层 createRoot，必须在应用代码执行前注入官方补丁。
      preEntry: '@ant-design/v5-patch-for-react-19',
      define: {
        __DOC_BASE__: JSON.stringify(BASE),
        __DOC_DEV__: JSON.stringify(process.env.NODE_ENV === 'development'),
        __PKG_VERSION__: JSON.stringify(pkg.version),
      },
    },
    resolve: {
      alias: {
        // 文档里的 demo 直接 import 包名，走源码，改完即时热更新
        [PKG_NAME]: path.join(__dirname, 'src'),
      },
    },
  },
  plugins: [
    pluginApiDocgen({
      entries: {
        CallsProvider: './src/index.tsx',
      },
      apiParseTool: 'react-docgen-typescript',
    }),
    pluginPreview(),
  ],
});
