// Speakapella | Spring 2027 TFA Congress
// Created by Akash Dravidam
// Run with Node.js 20 or newer. No packages or API key required.

import assert from 'node:assert/strict';

const endpoint = 'https://debate-iq-docket.easy-snow-7847.chatgpt.site/api/tfa';
const site = 'https://debate-iq.debateiqapp.workers.dev';

function practiceLinks(number) {
  if (!Number.isInteger(number) || number < 1 || number > 20) {
    throw new Error('Choose a number from 1 to 20.');
  }
  return {
    page: site + '/spring/' + String(number).padStart(2, '0') + '.png',
    guide: site + '/?season=spring&item=' + number + '#docket',
    practice: site + '/?mode=2&bill=' + number + '#coach',
  };
}

const usage = 'Usage: node docket.mjs [public topic | school | item number | --check]';
let nextId = 0;

// This endpoint accepts independent, read-only MCP tool calls over JSON-RPC.
async function callTool(name, args) {
  const id = ++nextId;
  const response = await fetch(endpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json, text/event-stream',
    },
    body: JSON.stringify({
      jsonrpc: '2.0',
      id,
      method: 'tools/call',
      params: { name, arguments: args },
    }),
    signal: AbortSignal.timeout(10000),
  });

  if (!response.ok) throw new Error('Docket service returned HTTP ' + response.status);
  const reply = await response.json();
  if (reply.id !== id || reply.jsonrpc !== '2.0') throw new Error('Unexpected reply');
  if (reply.error) throw new Error(reply.error.message);
  if (reply.result?.isError) throw new Error(reply.result.content[0].text);
  const data = reply.result?.structuredContent;
  if (data?.season !== 'TFA Spring 2027') throw new Error('Check the docket season');
  return data;
}

const search = query => callTool('search_tfa_bills', { query });
const getBill = number => callTool('get_tfa_bill', { number });

async function checkDocket() {
  const { results } = await search('');
  assert.deepEqual(results.map(b => b.number), Array.from({ length: 20 }, (_, i) => i + 1));
  const cameras = await search('Flock');
  assert.deepEqual(cameras.results.map(b => b.number), [8, 16]);

  // Read one proposal at a time so the check stays light on the public service.
  for (const item of results) {
    const bill = await getBill(item.number);
    assert.equal(bill.number, item.number);
    assert.equal(bill.title, item.title);
    assert.equal(bill.school, item.school);
    assert.equal(bill.page, item.number + 1);
    assert.ok(bill.sections.length > 0);
    assert.equal(bill.debates.length, 3);
    assert.ok(bill.debates.every(d => d.question && d.affirmative && d.negative));
    const links = practiceLinks(item.number);
    assert.equal(new URL(links.practice).searchParams.get('bill'), String(item.number));
    assert.equal(new URL(links.guide).searchParams.get('item'), String(item.number));
    const urls = [...Object.values(links), bill.guide, bill.original_page, bill.video.url, ...bill.debates.map(d => d.source.url)];
    for (const url of urls) assert.equal(new URL(url).protocol, 'https:');
  }
  console.log('Passed: 20 proposals, 60 debate questions and both Flock results.');
}

async function main(input) {
  if (input === '--check') return checkDocket();
  if (input === '--help') return console.log(usage);
  if (/^\d+$/.test(input)) {
    const number = Number(input);
    const links = practiceLinks(number);
    const bill = await getBill(number);
    console.log(bill.number + '. ' + bill.title, '(' + bill.school + ')');
    console.log(bill.proposal);
    console.log('Original page ' + bill.page, links.page);
    for (const debate of bill.debates) {
      console.log('\n' + debate.question);
      console.log('For:', debate.affirmative);
      console.log('Against:', debate.negative);
      console.log('Source:', debate.source.pub, debate.source.url);
    }
    console.log('\nFull guide:', links.guide);
    console.log('Practice this bill:', links.practice);
    return;
  }

  // Only send public search terms. Never paste a speech or personal details.
  if (input.startsWith('-') || input.length > 80 || /[@:/\\\r\n]|\d{7}/.test(input)) {
    throw new Error(usage);
  }
  const { results } = await search(input);
  if (!results.length) return console.log('No matches. Try a topic such as Flock.');
  for (const bill of results) {
    console.log(bill.number + '. ' + bill.title, '(' + bill.school + ')');
  }
}

try {
  await main(process.argv.slice(2).join(' ').trim());
} catch (error) {
  console.error('Speakapella:', error.message);
  process.exitCode = 1;
}
