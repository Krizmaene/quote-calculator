import { test } from 'node:test'
import assert from 'node:assert/strict'
import { getLineTotal } from './pricing.js'

test('no discount below 100 units', () => {
    assert.equal(getLineTotal(10, 99), 990)
})

test('10% off at exactly 100 units', () => {
    assert.equal(getLineTotal(10, 100), 900)
})

test('10% off above 100 units', () => {
    assert.equal(getLineTotal(10, 150), 1350)
})

test('zero quantity is zero', () => {
    assert.equal(getLineTotal(10, 0), 0)
})