const crypto = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');
const { setTimeout } = require('node:timers/promises');

const repository = process.env.INPUT_REPOSITORY;
const version = process.env.INPUT_VERSION;
const directory = process.env.INPUT_DIRECTORY;
const token = process.env.INPUT_TOKEN;
const apiBase = process.env.GITHUB_API_URL || 'https://api.github.com';
const serverBase = process.env.GITHUB_SERVER_URL || 'https://github.com';
const arch = { x64: 'x86_64', arm64: 'aarch64' }[process.arch] || process.arch;
const asset = `hestia-${arch}-${process.platform}`;
const binary = path.join(directory, asset);

function fail(message) {
  console.log(`::error::${message}`);
  process.exit(1);
}

async function fetchRetrying(url, init, read) {
  for (let attempt = 1; ; attempt++) {
    let problem;
    try {
      const response = await fetch(url, init);
      if (response.ok) return { response, body: await read(response) };
      if (response.status !== 429 && response.status < 500) return { response };
      problem = `HTTP ${response.status}`;
    } catch (error) {
      problem = error.cause?.message || error.message;
    }
    if (attempt === 5) fail(`${url} failed after ${attempt} attempts: ${problem}`);
    const delay = 1000 * 2 ** (attempt - 1);
    console.log(`${url}: ${problem}; retrying in ${delay / 1000}s`);
    await setTimeout(delay);
  }
}

async function attested(data) {
  const digest = crypto.createHash('sha256').update(data).digest('hex');
  const url = `${apiBase}/repos/${repository}/attestations/sha256:${digest}`;
  const headers = { Accept: 'application/vnd.github+json', 'X-GitHub-Api-Version': '2022-11-28' };
  if (token) headers.Authorization = `Bearer ${token}`;
  const { response, body } = await fetchRetrying(url, { headers }, (r) => r.json());
  if (response.status === 404) return false;
  if (!response.ok) fail(`attestation lookup failed: HTTP ${response.status} for ${url}`);
  if (!body.attestations?.length) return false;
  console.log(`attestation verified for ${asset} (sha256:${digest}) in ${repository}`);
  return true;
}

async function main() {
  if (fs.existsSync(binary) && (await attested(fs.readFileSync(binary)))) {
    console.log(`using cached ${binary}`);
  } else {
    const url = `${serverBase}/${repository}/releases/download/${version}/${asset}`;
    console.log(`downloading ${url}`);
    const { response, body } = await fetchRetrying(url, {}, (r) => r.arrayBuffer());
    if (!response.ok) fail(`download failed: HTTP ${response.status} for ${url}`);
    const data = Buffer.from(body);
    if (!(await attested(data))) {
      fail(`no build attestation found for ${asset} in ${repository}; refusing to run an unverified binary`);
    }
    fs.mkdirSync(directory, { recursive: true });
    fs.writeFileSync(binary, data);
  }
  fs.appendFileSync(process.env.GITHUB_OUTPUT, `binary=${binary}\n`);
}

main();
