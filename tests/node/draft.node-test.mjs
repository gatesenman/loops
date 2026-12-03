import test from 'node:test'
import assert from 'node:assert/strict'
import { slugify } from '../../src/lib/draft.ts'

test('中文标题生成非空 slug，而不是被清成空串', () => {
  assert.equal(slugify('提交信息生成器'), '提交信息生成器')
  assert.equal(slugify('  PR 描述 撰写 '), 'pr-描述-撰写')
  assert.notEqual(slugify('代码讲解'), slugify('SQL 优化'))
})

test('英文行为保持不变，标点被去掉，首尾连字符被裁掉', () => {
  assert.equal(slugify('Commit Message Generator'), 'commit-message-generator')
  assert.equal(slugify('Hello, World!'), 'hello-world')
  assert.equal(slugify('-- Draft -- '), 'draft')
  assert.equal(slugify('a   b---c'), 'a-b-c')
})

test('只有标点/空白的标题得到空 slug', () => {
  assert.equal(slugify('  !!! ??? '), '')
  assert.equal(slugify(''), '')
})
