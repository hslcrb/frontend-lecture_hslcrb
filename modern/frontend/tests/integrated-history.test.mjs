import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {parseHistory,renderHistory,input,output} from '../scripts/generate-history.mjs'
const md=readFileSync(input,'utf8')
const sections=parseHistory(md)
test('complete aligned language sections and evidence',()=>{assert.ok(sections.length>=1);for(const s of sections){assert.deepEqual(Object.keys(s.translations),['ko','en','ja']);assert.ok(s.evidence.length)}})
test('tracked TSX is deterministic and not stale',()=>{assert.equal(readFileSync(output,'utf8'),renderHistory(sections));assert.equal(renderHistory(parseHistory(md)),renderHistory(sections))})
test('missing language, raw HTML, untrusted URL and numeric mismatch fail closed',()=>{
  assert.throws(()=>parseHistory(md.replace('### ja','### xx')))
  assert.throws(()=>parseHistory(md.replace('기존 교사의 공개','<script>기존 교사의 공개')))
  assert.throws(()=>parseHistory(md.replace('https://github.com','javascript:alert')))
  assert.throws(()=>parseHistory(md.replace('44 original HTML','45 original HTML')))
  assert.throws(()=>parseHistory(md.replace('## S02','## S01')))
})
test('one edited translation regenerates output without changing other languages',()=>{
  const next=parseHistory(md.replace('Origin: modernization','Origin: careful modernization'))
  assert.notEqual(renderHistory(next),renderHistory(sections))
  assert.deepEqual(next[0].translations.ko,sections[0].translations.ko)
  assert.deepEqual(next[0].translations.ja,sections[0].translations.ja)
})
