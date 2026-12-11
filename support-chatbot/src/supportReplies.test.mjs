import assert from 'node:assert/strict'
import test from 'node:test'
import { getSupportReply } from './supportReplies.mjs'

test('answers shipping questions with the demo shipping window', () => {
  assert.match(getSupportReply('How long does shipping take?'), /1–2 business days/)
})

test('answers return questions with the demo return policy', () => {
  assert.match(getSupportReply('Can I return this item?'), /30 days/)
})

test('does not claim access to personal order information', () => {
  assert.match(getSupportReply('Where is my order?'), /can’t access personal order details/)
})

test('offers a useful next step for unsupported questions', () => {
  assert.match(getSupportReply('Do you offer gift wrapping?'), /shipping, returns, or order questions/)
})
