# react-ant-calls
> Callable antd modals, prompts, messages, and notifications via react-call provider and hook.

[![version][version-image]][version-url]
[![license][license-image]][license-url]
[![download][download-image]][download-url]

## installation
```shell
npm install -S @jswork/react-ant-calls
```

## usage
  ```jsx
  import { CallsProvider, useCalls } from '@jswork/react-ant-calls';

  // main.tsx — 应用根部挂载一次
  function Root() {
    return (
      <CallsProvider>
        <App />
      </CallsProvider>
    );
  }

  // 任意子组件中调用
  function App() {
    const { alert, confirm, prompt, dialog, msg, notif } = useCalls();

    const handleDelete = async () => {
      const ok = await confirm.call({
        title: '删除确认',
        content: '删除后不可恢复，确定继续？',
      });
      if (ok) msg.success('已删除');
    };

    return <button onClick={handleDelete}>删除</button>;
  }
  ```

## React 19 兼容性

`msg` / `notif` 基于 antd 5 的静态 `message` / `notification` API，它们需要独立的 React root。React 19 从 `react-dom` 顶层移除了 `createRoot`，因此使用 React 19 的应用需在入口引入 antd 官方补丁，否则静态 `message` / `notification` 不会渲染（`alert` / `confirm` / `prompt` / `dialog` 不受影响）：

```ts
// main.tsx — 放在应用最顶部
import '@ant-design/v5-patch-for-react-19';
```

```shell
npm install -S @ant-design/v5-patch-for-react-19
```

React 18 及以下无需此补丁。本仓库文档站已在 `rspress.config.ts` 的 `source.preEntry` 中注入。

## development

单包工程（rslib + Rspress + Rstest），文档站即预览站。

```bash
pnpm install
pnpm dev          # Rspress 文档站，端口 4321
pnpm build        # 构建库到 dist/（ESM + d.ts + style.css）
pnpm test         # Rstest 测试
pnpm typecheck    # 类型检查
pnpm docs:build   # 构建静态文档站到 doc_build/
```

## preview
- https://afeiship.github.io/react-ant-calls/

## license
Code released under [the MIT license](https://github.com/afeiship/react-ant-calls/blob/master/LICENSE.txt).

[version-image]: https://img.shields.io/npm/v/@jswork/react-ant-calls
[version-url]: https://npmjs.org/package/@jswork/react-ant-calls

[license-image]: https://img.shields.io/npm/l/@jswork/react-ant-calls
[license-url]: https://github.com/afeiship/react-ant-calls/blob/master/LICENSE.txt

[download-image]: https://img.shields.io/npm/dm/@jswork/react-ant-calls
[download-url]: https://www.npmjs.com/package/@jswork/react-ant-calls
