import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { test } from 'node:test';
import { resolveSourceBuildCachePaths } from './source-cache.mjs';

const scriptPath = fileURLToPath(import.meta.url);
const repositoryRoot = resolve(dirname(scriptPath), '..');
const fixtureBase = join(repositoryRoot, '.cache', 'source-build-cache-tests');
mkdirSync(fixtureBase, { recursive: true });

function createFixture(t) {
  const root = mkdtempSync(join(fixtureBase, 'node-resolver-'));
  const ancestor = join(root, 'ancestor');
  const repository = join(ancestor, 'project', 'repo');
  mkdirSync(join(ancestor, 'SharedTemp'), { recursive: true });
  mkdirSync(repository, { recursive: true });
  t.after(() => {
    const base = resolve(fixtureBase) + sep;
    const target = resolve(root);
    assert.ok(target.startsWith(base), 'fixture cleanup must remain inside its owned test root');
    rmSync(target, { recursive: true, force: true });
  });
  return { root, ancestor, repository };
}

test('uses the nearest existing ancestor SharedTemp for defaults', (t) => {
  const fixture = createFixture(t);
  const paths = resolveSourceBuildCachePaths(fixture.repository, {});
  const expectedRoot = join(fixture.ancestor, 'SharedTemp', 'build-cache');
  assert.equal(paths.GoBuild, join(expectedRoot, 'go-build'));
  assert.equal(paths.GoModules, join(expectedRoot, 'go-mod'));
  assert.equal(paths.Npm, join(expectedRoot, 'npm'));
});

test('uses local configuration, then honors process cache overrides', (t) => {
  const fixture = createFixture(t);
  const configuredRoot = join(fixture.root, 'configured-cache');
  const configDirectory = join(fixture.repository, '.cache');
  mkdirSync(configDirectory, { recursive: true });
  writeFileSync(join(configDirectory, 'source-build-cache.json'), JSON.stringify({ schemaVersion: 1, root: configuredRoot }));
  const configured = resolveSourceBuildCachePaths(fixture.repository, {});
  assert.equal(configured.GoBuild, join(configuredRoot, 'go-build'));
  assert.equal(configured.GoModules, join(configuredRoot, 'go-mod'));
  assert.equal(configured.Npm, join(configuredRoot, 'npm'));

  const overridden = resolveSourceBuildCachePaths(fixture.repository, {
    GOCACHE: join(fixture.root, 'override-go-build'),
    GOMODCACHE: join(fixture.root, 'override-go-mod'),
    npm_config_cache: join(fixture.root, 'override-npm'),
  });
  assert.equal(overridden.GoBuild, join(fixture.root, 'override-go-build'));
  assert.equal(overridden.GoModules, join(fixture.root, 'override-go-mod'));
  assert.equal(overridden.Npm, join(fixture.root, 'override-npm'));
  assert.equal(resolveSourceBuildCachePaths(fixture.repository, {
    npm_config_cache: 'relative lower', NPM_CONFIG_CACHE: 'relative upper',
  }).Npm, 'relative lower');
  assert.equal(resolveSourceBuildCachePaths(fixture.repository, {
    npm_config_cache: '', NPM_CONFIG_CACHE: 'relative upper',
  }).Npm, 'relative upper');
});

test('CLI prints a selected path and rejects malformed local configuration', (t) => {
  const fixture = createFixture(t);
  const environment = { ...process.env, GOCACHE: '', GOMODCACHE: '', npm_config_cache: '' };
  const result = spawnSync(process.execPath, [fileURLToPath(new URL('./source-cache.mjs', import.meta.url)), fixture.repository, 'GoBuild'], {
    encoding: 'utf8',
    env: environment,
  });
  assert.equal(result.status, 0, result.stderr);
  assert.equal(result.stdout.trim(), join(fixture.ancestor, 'SharedTemp', 'build-cache', 'go-build'));

  const configDirectory = join(fixture.repository, '.cache');
  mkdirSync(configDirectory, { recursive: true });
  writeFileSync(join(configDirectory, 'source-build-cache.json'), JSON.stringify({ schemaVersion: 2, root: fixture.root }));
  assert.throws(() => resolveSourceBuildCachePaths(fixture.repository, {}), /schemaVersion must be 1/);
});