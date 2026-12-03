import test from 'node:test'
import assert from 'node:assert/strict'
import { fillTemplate, unfilledPlaceholders } from '../../src/lib/render.ts'
import { extractVariables } from '../../src/lib/validate.ts'

test('中文变量名能被填充', () => {
  assert.equal(fillTemplate('写一篇关于{{主题}}的文章，语气{{ 语气 }}', { 主题: '量子计算', 语气: '轻松' }), '写一篇关于量子计算的文章，语气轻松')
})

test('未填的中文/英文占位符原样保留并能被检出', () => {
  const out = fillTemplate('{{主题}} / {{lang}} / {{a.b-c}}', { lang: 'English' })
  assert.equal(out, '{{主题}} / English / {{a.b-c}}')
  assert.deepEqual(unfilledPlaceholders(out), ['主题', 'a.b-c'])
})

test('extractVariables 能收集中文变量，按首次出现去重', () => {
  const d = { payload: { goal: '讨论{{主题}}与{{scope}}', instructions: '{{主题}}再来一次', stopCondition: '{{受众}}' } }
  assert.deepEqual(extractVariables(d), ['主题', 'scope', '受众'])
})

test('英文行为不变：空值不替换，值里的 $& 不被当作替换模式', () => {
  assert.equal(fillTemplate('a {{x}} b {{y}}', { x: '', y: '$&-1' }), 'a {{x}} b $&-1')
  assert.equal(fillTemplate('{{ x }}', { x: 'ok' }), 'ok')
})
