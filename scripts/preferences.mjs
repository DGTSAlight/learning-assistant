import { randomUUID } from 'node:crypto';
import { closeSync, mkdirSync, openSync, readFileSync, renameSync, rmSync, writeFileSync } from 'node:fs';
import { homedir } from 'node:os';
import path from 'node:path';

const configRoot = process.platform === 'win32'
  ? absoluteDirectory(process.env.APPDATA, path.join(homedir(), 'AppData', 'Roaming'))
  : absoluteDirectory(process.env.XDG_CONFIG_HOME, path.join(homedir(), '.config'));
const config = path.join(configRoot, 'learning-assistant', 'config.json');
const featureValues = new Set(['ask', 'on', 'off']);

function absoluteDirectory(candidate, fallback) {
  return candidate && isAbsolutePath(candidate) ? candidate : fallback;
}

function isAbsolutePath(value) {
  return typeof value === 'string' && path.isAbsolute(value) &&
    (process.platform !== 'win32' || path.parse(value).root.length > 1);
}

function readConfig() {
  let source;
  try {
    source = readFileSync(config, 'utf8');
  } catch (error) {
    return { status: error.code === 'ENOENT' ? 'missing' : 'unreadable' };
  }
  let data;
  try {
    data = JSON.parse(source.replace(/^\uFEFF/, ''));
  } catch {
    return { status: 'invalid' };
  }
  if (!data || typeof data !== 'object' || Array.isArray(data)) return { status: 'invalid' };
  if (data.schema_version !== 1) return { status: 'unsupported_schema' };
  return { status: 'ok', data };
}

function installedVersion() {
  const source = readFileSync(new URL('../SKILL.md', import.meta.url), 'utf8');
  const frontmatter = source.split(/^---\s*$/mu, 3)[1] || '';
  const version = frontmatter.match(/^metadata:[ \t]*\r?\n(?:^[ \t]+[^\r\n]*\r?\n)*?^[ \t]+version:[ \t]*["']?(\d+\.\d+\.\d+)["']?[ \t]*\r?$/mu);
  if (!version) throw new Error('Could not read the skill version from SKILL.md.');
  return version[1];
}

function showPreferences() {
  const { status, data = {} } = readConfig();
  const preferences = {};
  const ignored = [];
  for (const name of ['answer_me_with_html', 'obsidian']) {
    if (featureValues.has(data[name])) preferences[name] = data[name];
    else if (Object.hasOwn(data, name)) ignored.push(name);
  }
  if (isAbsolutePath(data.python_path) || data.python_path === null) preferences.python_path = data.python_path;
  else if (Object.hasOwn(data, 'python_path')) ignored.push('python_path');
  if (typeof data.last_setup_skill_version === 'string' && /^\d+\.\d+\.\d+$/.test(data.last_setup_skill_version)) {
    preferences.last_setup_skill_version = data.last_setup_skill_version;
  } else if (Object.hasOwn(data, 'last_setup_skill_version')) ignored.push('last_setup_skill_version');
  console.log(JSON.stringify({ status, path: config, preferences, ignored }));
}

function parseUpdate(args) {
  const changes = {};
  for (let i = 0; i < args.length; i++) {
    const flag = args[i];
    switch (flag) {
      case '--answer-me-with-html':
      case '--obsidian': {
        const value = args[++i];
        if (!featureValues.has(value)) throw new Error(flag + ' needs ask, on, or off.');
        changes[flag.slice(2).replaceAll('-', '_')] = value;
        break;
      }
      case '--python-path': {
        const value = args[++i];
        if (value !== 'auto' && !isAbsolutePath(value)) {
          throw new Error('--python-path needs an absolute path or auto.');
        }
        changes.python_path = value === 'auto' ? null : value;
        break;
      }
      case '--remember-setup':
        changes.last_setup_skill_version = installedVersion();
        break;
      default:
        throw new Error('Unknown option: ' + flag);
    }
  }
  if (!Object.keys(changes).length) throw new Error('Specify at least one preference to update.');
  return changes;
}

function savePreferences(changes) {
  mkdirSync(path.dirname(config), { recursive: true, mode: 0o700 });
  const lockPath = config + '.lock';
  let lock;
  try {
    lock = openSync(lockPath, 'wx', 0o600);
  } catch (error) {
    if (error.code === 'EEXIST') throw new Error('Another preference update holds the lock. Try again when it finishes.');
    throw error;
  }
  const temporary = config + '.' + randomUUID() + '.tmp';
  try {
    writeFileSync(lock, String(process.pid) + '\n');
    const current = readConfig();
    if (current.status !== 'ok' && current.status !== 'missing') {
      throw new Error('Cannot update the existing configuration (' + current.status + '): ' + config);
    }
    const data = { schema_version: 1, ...current.data, ...changes };
    writeFileSync(temporary, JSON.stringify(data, null, 2) + '\n', { flag: 'wx', mode: 0o600 });
    renameSync(temporary, config);
  } finally {
    try {
      rmSync(temporary, { force: true });
    } finally {
      closeSync(lock);
      rmSync(lockPath, { force: true });
    }
  }
}

const [, , command, ...args] = process.argv;
try {
  if ((!command || command === 'show') && args.length === 0) {
    showPreferences();
  } else if (command === 'set') {
    savePreferences(parseUpdate(args));
    showPreferences();
  } else {
    throw new Error('Usage: preferences.mjs show | set [--answer-me-with-html ask|on|off] [--obsidian ask|on|off] [--python-path PATH|auto] [--remember-setup]');
  }
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
