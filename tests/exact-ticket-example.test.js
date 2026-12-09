const test = require('node:test');
const assert = require('node:assert/strict');
const { ticketText, demonstrate } = require('../examples/exact-ticket-logs');

for (const [label, input, expected] of [
  ['ordinary ticket', 12345, '12345'],
  ['safe boundary', Number.MAX_SAFE_INTEGER, '9007199254740991'],
  ['zero is represented, not inferred to be a valid trade', 0, '0'],
  ['large string', '432345564230835570', '432345564230835570'],
  ['unsigned 64-bit maximum as text', '18446744073709551615', '18446744073709551615'],
  ['existing string formatting', '00123', '00123'],
  ['missing null', null, null],
  ['missing undefined', undefined, null],
]) {
  test(`ticketText preserves ${label}`, () => assert.equal(ticketText(input), expected));
}

for (const [label, input] of [
  ['unsafe integer', 9007199254740992],
  ['fraction', 1.5], ['negative integer', -1],
  ['NaN', NaN], ['infinity', Infinity], ['boolean', true],
  ['empty string', ''], ['decimal string', '1.5'],
  ['exponent string', '1e10'], ['negative string', '-1'],
  ['whitespace', ' 123 '], ['object', {}],
]) {
  test(`ticketText rejects ${label}`, () => assert.throws(() => ticketText(input), TypeError));
}

test('offline example preserves unquoted nested tickets through the real SDK WebSocket parser',
  { timeout: 10000 }, demonstrate);
