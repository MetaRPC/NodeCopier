#!/usr/bin/env node
'use strict';

// Offline worksheet only. Never infer instrument equivalence from a symbol name.
const fs = require('node:fs');

function symbols(value, label) {
  if (!Array.isArray(value) || value.length === 0 || value.length > 250)
    throw new Error(`${label}: provide 1–250 symbol names`);
  if (value.some(name => typeof name !== 'string' || !name.trim() || name.length > 100 || /[\x00-\x1f\x7f]/.test(name)))
    throw new Error(`${label}: names must be nonempty strings, at most 100 characters, without control characters`);
  return [...new Set(value.map(name => name.trim()))];
}

function compareSymbols(input) {
  if (!input || typeof input !== 'object' || Array.isArray(input))
    throw new Error('Provide an object with master and follower arrays');
  const master = symbols(input.master, 'master');
  const follower = symbols(input.follower, 'follower');
  return master.map(name => {
    const key = name.toLowerCase();
    const candidates = follower.filter(other => {
      const lower = other.toLowerCase();
      return lower.startsWith(key) || lower.endsWith(key);
    });
    return {
      master: name,
      status: candidates.length > 1 ? 'ambiguous' : candidates.length === 0 ? 'no_name_match'
        : candidates[0] === name ? 'exact_name' : 'review_candidate',
      candidates,
      requiresSpecificationReview: true,
    };
  });
}

if (require.main === module) {
  try {
    if (process.argv.length !== 3) throw new Error('Usage: node examples/symbol-preflight.cjs <symbols.json>');
    const content = fs.readFileSync(process.argv[2], 'utf8');
    if (content.length > 100000) throw new Error('Input exceeds 100,000 characters');
    const rows = compareSymbols(JSON.parse(content.replace(/^\uFEFF/, '')));
    console.log(JSON.stringify({
      mode: 'offline_name_review',
      warning: 'Names do not establish instrument equivalence. Verify contracts, units, currencies, volume limits and trading permissions at both brokers. No mapping is selected or sent.',
      rows,
    }, null, 2));
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}

module.exports = { compareSymbols };
