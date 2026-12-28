#!/usr/bin/env node
/** Pack a Chromium extension directory into a self-signed CRX3 file.
 *
 * Usage: make-crx.mjs <extension-dir> <output.crx> [key.pem]
 *
 * Node port of make-crx.py — no python, no openssl: the archive uses the
 * system `zip` (same as the Makefile zip/xpi targets) and RSA key handling
 * uses node:crypto. Generates an ephemeral key next to the build output when
 * none is provided.
 */
import { execFileSync } from 'node:child_process';
import crypto from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const varint = (n) => {
  const out = [];
  let value = n;
  for (;;) {
    const b = value & 0x7f;
    value >>= 7;
    if (value) out.push(b | 0x80);
    else {
      out.push(b);
      return Buffer.from(out);
    }
  }
};

const fieldBytes = (num, payload) =>
  Buffer.concat([varint((num << 3) | 2), varint(payload.length), payload]);
const fieldStr = (num, text) => fieldBytes(num, Buffer.from(text));

const ensureKey = (keyPath) => {
  if (fs.existsSync(keyPath)) return;
  fs.mkdirSync(path.dirname(keyPath), { recursive: true });
  const { privateKey } = crypto.generateKeyPairSync('rsa', {
    modulusLength: 2048,
    publicExponent: 65537,
  });
  fs.writeFileSync(
    keyPath,
    privateKey.export({ type: 'pkcs1', format: 'pem' }),
    { mode: 0o600 }
  );
};

const zipDir = (src) => {
  const tmp = path.join(os.tmpdir(), `crx-${process.pid}-${Date.now()}.zip`);
  try {
    execFileSync('zip', ['-r', '-X', tmp, '.'], { cwd: src, stdio: 'pipe' });
    return fs.readFileSync(tmp);
  } finally {
    fs.rmSync(tmp, { force: true });
  }
};

const main = () => {
  const [, , src, out, keyArg] = process.argv;
  if (!src || !out) {
    console.error('usage: make-crx.mjs <extension-dir> <output.crx> [key.pem]');
    process.exit(1);
  }
  const key = keyArg ?? path.join(path.dirname(out) || '.', '.crx-key.pem');
  ensureKey(key);
  const privateKey = crypto.createPrivateKey(fs.readFileSync(key));
  const pubDer = crypto
    .createPublicKey(privateKey)
    .export({ format: 'der', type: 'spki' });

  const archive = zipDir(src);
  const zipHash = crypto.createHash('sha256').update(archive).digest();

  // CrxFileHeader { sha256_hash }
  const fileHeader = fieldBytes(1, zipHash);
  const signature = crypto.sign('sha256', fileHeader, privateKey);
  const crxId = crypto
    .createHash('sha256')
    .update(pubDer)
    .digest()
    .subarray(0, 16);

  // AsymmetricKeyProof { public_key, signature }
  const proof = Buffer.concat([
    fieldBytes(1, pubDer),
    fieldBytes(2, signature),
  ]);
  // SignedData.proofs["sha256_with_rsa"] = proof  (map entry)
  const mapEntry = Buffer.concat([
    fieldStr(1, 'sha256_with_rsa'),
    fieldBytes(2, proof),
  ]);
  const signedData = Buffer.concat([
    fieldBytes(1, crxId),
    fieldBytes(2, mapEntry),
  ]);
  // CrxHeader { signed_header_data, signatures }
  const header = Buffer.concat([
    fieldBytes(1, fileHeader),
    fieldBytes(2, signedData),
  ]);

  const size = Buffer.alloc(8);
  size.writeUInt32LE(3, 0);
  size.writeUInt32LE(header.length, 4);
  const crx = Buffer.concat([Buffer.from('Cr24'), size, header, archive]);
  fs.mkdirSync(path.dirname(out) || '.', { recursive: true });
  fs.writeFileSync(out, crx);
  console.log(`wrote ${out} (${crx.length} bytes, key ${key})`);
};

main();
