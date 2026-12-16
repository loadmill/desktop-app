import fs from 'fs';
import os from 'os';
import path from 'path';

import { getDroidCuaCliPath } from '../../../src/main-process/agent/droid-cua-cli';

test('only advertises a bundled Droid CLI that supports monitors', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'Loadmill Resources '));
  const pkg = path.join(dir, 'node_modules', '@loadmill', 'droid-cua');
  const cli = path.join(pkg, 'bin', 'droid-cua');
  const support = path.join(pkg, 'build', 'src', 'cli', 'monitor-progress.js');
  try {
    expect(getDroidCuaCliPath(pkg)).toBeUndefined();
    fs.mkdirSync(path.dirname(cli), { recursive: true });
    fs.writeFileSync(cli, '');
    expect(getDroidCuaCliPath(pkg)).toBeUndefined();
    fs.mkdirSync(path.dirname(support), { recursive: true });
    fs.writeFileSync(support, '');
    expect(getDroidCuaCliPath(pkg)).toBe(cli);
  } finally {
    fs.rmSync(dir, { force: true, recursive: true });
  }
});
