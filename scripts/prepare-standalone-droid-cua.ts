import { execSync } from 'child_process';
import { warn } from 'console';
import * as fs from 'fs';
import * as path from 'path';

import { config } from 'dotenv';

import { getDroidCuaCliPath } from '../src/main-process/agent/droid-cua-cli';

if (process.argv.includes('--dev')) {
  config();
  if (process.env.DROID_CUA_DIR) {
    if (!getDroidCuaCliPath(process.env.DROID_CUA_DIR)) {
      throw new Error('Build the monitor-capable Droid CLI in DROID_CUA_DIR before starting the app.');
    }
    process.exit(0);
  }
}

const name = 'standalone_droid_cua';
const mac = process.argv.includes('--mac');
const packageSpec = process.env.DROID_CUA_PACKAGE || 'latest';

for (const arch of mac ? ['x64', 'arm64'] : [process.arch]) {
  const dir = mac ? path.join(`${name}_arch`, arch, name) : name;
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'package.json'), JSON.stringify({
    dependencies: { '@loadmill/droid-cua': packageSpec },
    private: true,
  }));
  execSync(`npm install --cpu=${arch} --install-links --no-audit --no-fund --ignore-scripts --no-bin-links --no-package-lock`, {
    cwd: dir,
    stdio: 'inherit',
  });

  const modules = path.join(dir, 'node_modules');
  const cli = path.join(modules, '@loadmill', 'droid-cua');
  // Cloud Chrome needs neither local desktop control nor the cross-platform RDP binaries.
  fs.rmSync(path.join(modules, '@zavora-ai', 'computer-use-mcp'), { force: true, recursive: true });
  fs.rmSync(path.join(cli, 'rdp-helpers'), { force: true, recursive: true });
  if (!getDroidCuaCliPath(cli)) {
    warn('The bundled Droid CLI does not support scheduled monitors. Desktop CUA will be disabled.');
  }
}
