// 零依赖运行纯逻辑测试：node --import ./tests/node/register.mjs --test tests/node/*.node-test.mjs
// 解析无扩展名的 .ts 相对导入（Node 24 原生剥离类型）。
import { register } from 'node:module'
register('./hooks.mjs', import.meta.url)
