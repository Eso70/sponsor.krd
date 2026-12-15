import { readFileSync } from 'fs';
import * as path from 'path';
/**
 * Unit specs must not depend on the developer's shell.
 *
 * Nest's `ConfigService` reads `process.env` before the values a spec passes
 * to its constructor, so an exported root `.env` (for example a terminal that
 * loads it, with `ROOT_DOMAIN=lvh.me:3011` or `CUSTOM_DOMAINS_ENABLED=true`)
 * silently replaced the configuration a spec declared and made results differ
 * by machine. Every variable the application declares in `.env.example` is
 * removed before each spec file loads; a spec that needs one sets it itself.
 * `NODE_ENV` is pinned to Jest's own `test` value rather than the shell's.
 * The end-to-end suite has its own environment file and is unaffected.
 */
const example = readFileSync(
  path.resolve(__dirname, '../../.env.example'),
  'utf8',
);
for (const line of example.split(/\r?\n/)) {
  const key = /^\s*#?\s*([A-Z][A-Z0-9_]*)=/.exec(line)?.[1];
  if (key) delete process.env[key];
}
process.env.NODE_ENV = 'test';
