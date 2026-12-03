import test from 'node:test'
import assert from 'node:assert/strict'
import { validateLoopDraft, lintLoop } from '../../src/lib/validate.ts'

const draft = (over = {}, payload = {}) => ({
  id: 'd1', kind: 'loop', title: '示例', slug: '', description: '', category: '', tags: [], visibility: 'private',
  version: '1.0.0', variables: [], triggers: [], scope: { appliesTo: ['all'] },
  payload: { goal: 'g', instructions: 'i'.repeat(30), stopCondition: 's', maxIterations: 3, ...payload },
  ...over,
})
const loopAsset = (id, title, triggers) => ({ id, title, slug: id, triggers, kind: 'loop', tags: [], variables: [], payload: {}, scope: { appliesTo: ['all'] } })

test('最大迭代次数必须是整数：2.5 被拒绝，整数通过', () => {
  assert.ok(validateLoopDraft(draft({}, { maxIterations: 2.5 }), []).errors.some((e) => e.includes('整数')))
  assert.deepEqual(validateLoopDraft(draft({}, { maxIterations: 3 }), []).errors, [])
  assert.ok(validateLoopDraft(draft({}, { maxIterations: 0 }), []).errors.length === 1)
  assert.ok(validateLoopDraft(draft({}, { maxIterations: Infinity }), []).errors.length === 1)
})

test('lint 把小数迭代次数判为无效（warn），整数为 pass', () => {
  const lvl = (n) => lintLoop(draft({}, { maxIterations: n })).items.find((i) => i.label === '最大迭代').level
  assert.equal(lvl(2.5), 'warn')
  assert.equal(lvl(5), 'pass')
  assert.equal(lvl(undefined), 'warn')
})

test('第二个及之后的触发词同样检查占用', () => {
  const others = [loopAsset('o1', '已有 Loop', [{ trigger: '#', keyword: 'Review' }])]
  const d = draft({ triggers: [{ trigger: '/', keyword: 'mine' }, { trigger: '#', keyword: 'review' }] })
  const r = validateLoopDraft(d, others)
  assert.equal(r.errors.length, 1)
  assert.match(r.errors[0], /#review.*已有 Loop/)
  const lint = lintLoop(d, others).items.find((i) => i.label === '触发词')
  assert.equal(lint.level, 'fail')
})

test('同一 Loop 内重复的触发词与空触发词被报告', () => {
  const dup = validateLoopDraft(draft({ triggers: [{ trigger: '/', keyword: 'go' }, { trigger: '/', keyword: 'GO' }] }), [])
  assert.equal(dup.errors.length, 1)
  assert.match(dup.errors[0], /本 Loop 内重复/)
  const empty = validateLoopDraft(draft({ triggers: [{ trigger: '/', keyword: 'ok' }, { trigger: '@', keyword: '  ' }] }), [])
  assert.deepEqual(empty.errors, ['已选择触发符但未填写触发词。'])
})

test('不冲突的多个触发词通过，并在 lint 里全部列出；无触发词仍是 warn', () => {
  const d = draft({ triggers: [{ trigger: '/', keyword: 'a' }, { trigger: '@', keyword: 'b' }] })
  assert.deepEqual(validateLoopDraft(d, []).errors, [])
  const item = lintLoop(d, []).items.find((i) => i.label === '触发词')
  assert.equal(item.level, 'pass')
  assert.match(item.message, /\/a、@b/)
  assert.equal(lintLoop(draft(), []).items.find((i) => i.label === '触发词').level, 'warn')
})

const v = (name, extra = {}) => ({ name, label: name, type: 'text', required: false, default: '', options: [], ...extra })

test('变量名为空、含空格/非法字符、重复声明都会报错', () => {
  const r = validateLoopDraft(draft({ variables: [v('ok'), v('bad name'), v('ok'), v('  ')] }, { goal: '{{ok}}' }), [])
  assert.ok(r.errors.some((e) => e.includes('未命名的变量')))
  assert.ok(r.errors.some((e) => e.includes('"bad name"') && e.includes('不支持的字符')))
  assert.ok(r.errors.some((e) => e.includes('"ok" 重复声明')))
})

test('枚举变量必须有选项，且默认值要在选项里', () => {
  const none = validateLoopDraft(draft({ variables: [v('lang', { type: 'enum' })] }, { goal: '{{lang}}' }), [])
  assert.ok(none.errors.some((e) => e.includes('没有可选项')))
  const badDef = validateLoopDraft(draft({ variables: [v('lang', { type: 'enum', options: ['en', 'zh'], default: 'fr' })] }, { goal: '{{lang}}' }), [])
  assert.ok(badDef.errors.some((e) => e.includes('默认值 "fr"')))
  const ok = validateLoopDraft(draft({ variables: [v('lang', { type: 'enum', options: ['en', 'zh'], default: 'zh' })] }, { goal: '{{lang}}' }), [])
  assert.deepEqual(ok.errors, [])
})

test('合法的中文/英文变量声明不报错；lint 对声明问题给 fail', () => {
  assert.deepEqual(validateLoopDraft(draft({ variables: [v('主题'), v('a.b-c')] }, { goal: '{{主题}} {{a.b-c}}' }), []).errors, [])
  const item = lintLoop(draft({ variables: [v('x y')] }, { goal: 'hi' })).items.find((i) => i.label === '变量声明')
  assert.equal(item.level, 'fail')
  assert.equal(lintLoop(draft({ variables: [v('x')] }, { goal: '{{x}}' })).items.find((i) => i.label === '变量声明'), undefined)
})
