import { existsSync, readFileSync, readdirSync, realpathSync } from 'node:fs';
import { isAbsolute, join, relative, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

// Read project metadata only. Commands in the profile are hints for the agent.
export function designSystem(root, id) {
  const base = realpathSync(root);
  const profile = name => join(base, 'systems', name, 'design-system.json');
  const ids = readdirSync(join(base, 'systems'), { withFileTypes: true })
    .filter(item => item.isDirectory() && existsSync(profile(item.name)))
    .map(item => item.name).sort();
  if (id === '--list') return ids;
  if (!id && ids.length === 1) id = ids[0];
  if (!ids.includes(id)) {
    throw new Error(`디자인 시스템 ID를 지정하세요. 등록된 ID는 ${ids.join(', ') || '없음'}입니다.`);
  }

  const config = JSON.parse(readFileSync(profile(id), 'utf8'));
  const { paths, styleEntry } = config;
  if (!config.name || !paths || typeof paths !== 'object' || Array.isArray(paths) || !Object.keys(paths).length) {
    throw new Error(`${id}/design-system.json에 name과 paths가 필요합니다.`);
  }
  for (const [key, path] of Object.entries(paths)) {
    if (typeof path !== 'string' || !path || isAbsolute(path)) {
      throw new Error(`${id} paths.${key}에 저장소 상대 경로를 지정하세요.`);
    }
    const target = relative(base, realpathSync(resolve(base, path)));
    if (target === '..' || target.startsWith('..' + sep) || isAbsolute(target)) {
      throw new Error(`${id} paths.${key} 경로가 저장소 밖을 가리킵니다.`);
    }
  }
  const result = { ...config, id };
  if (paths.package) {
    const pkg = JSON.parse(readFileSync(resolve(base, paths.package), 'utf8'));
    if (styleEntry && !pkg.exports?.[styleEntry]) {
      throw new Error(`${pkg.name}에서 ${styleEntry} 공개 경로를 찾지 못했습니다.`);
    }
    result.package = { name: pkg.name, version: pkg.version };
  }
  return result;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try {
    if (process.argv.length > 3) throw new Error('node scripts/design-system.mjs [--list | ID]');
    console.log(JSON.stringify(designSystem(process.cwd(), process.argv[2]), null, 2));
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
