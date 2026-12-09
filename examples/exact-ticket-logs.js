// Offline demonstration: binds only to loopback; no MetaRPC or broker calls.
const assert = require('node:assert/strict');
const { once } = require('node:events');
const { WebSocketServer } = require('ws');
const { CopierService } = require('../dist');

function ticketText(value) {
  if (value === null || value === undefined) return null;
  if (typeof value === 'string' && /^\d+$/.test(value)) return value;
  if (typeof value === 'number' && Number.isSafeInteger(value) && value >= 0) {
    return String(value);
  }
  throw new TypeError('Expected an exact non-negative integer ticket or digit string');
}

async function demonstrate() {
  // Keep the large integer in JSON text. A JavaScript number literal would
  // already lose precision before JSON.stringify could send it.
  const raw = '{"copierId":"offline-demo","success":false,"exceptionCode":"OFFLINE_FIXTURE","masterOrder":{"ticket":432345564230835570,"lots":0.01},"slaveTicket":9007199254740993}';
  const server = new WebSocketServer({ host: '127.0.0.1', port: 0 });
  await once(server, 'listening');
  server.on('connection', (ws, request) => {
    assert.equal(request.headers.apikey, 'offline-example');
    assert.equal(request.url, '/OnTradeLog?id=offline-demo');
    ws.send(raw);
  });
  const service = new CopierService(`http://127.0.0.1:${server.address().port}`, 'offline-example');
  let stream;
  let timeout;
  try {
    const log = await new Promise((resolve, reject) => {
      timeout = setTimeout(() => reject(new Error('Local fixture timed out')), 5000);
      stream = service.streamTradeLogs('offline-demo', resolve, reject);
    });
    const masterTicket = ticketText(log.masterOrder.ticket);
    const slaveTicket = ticketText(log.slaveTicket);
    assert.equal(masterTicket, '432345564230835570');
    assert.equal(slaveTicket, '9007199254740993');
    assert.equal(log.masterOrder.lots, 0.01);
    assert.equal(log.success, false);
    assert.equal(JSON.parse(JSON.stringify(log)).masterOrder.ticket, masterTicket);
    console.log('Plain JSON.parse ticket:', JSON.parse(raw).masterOrder.ticket);
    console.log('SDK master ticket:', masterTicket);
    console.log('SDK slave ticket:', slaveTicket);
    console.log('Volume remains a number:', typeof log.masterOrder.lots);
    console.log('Trade success remains:', log.success);
  } finally {
    clearTimeout(timeout);
    if (stream) stream.ws.terminate();
    service.close();
    await new Promise(resolve => server.close(resolve));
  }
}

module.exports = { ticketText, demonstrate };
if (require.main === module) {
  demonstrate().catch(error => { console.error(error.message); process.exitCode = 1; });
}
