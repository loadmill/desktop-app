import { existsSync } from 'fs';
import path from 'path';

export const getDroidCuaCliPath = (pkg: string): string | undefined => {
  const cli = path.resolve(pkg, 'bin', 'droid-cua');
  // Earlier CLI releases can run web tests but never write monitor-result.json.
  const monitorSupport = path.join(pkg, 'build', 'src', 'cli', 'monitor-progress.js');
  return existsSync(cli) && existsSync(monitorSupport) ? cli : undefined;
};
