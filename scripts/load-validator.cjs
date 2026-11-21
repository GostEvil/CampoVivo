const fs = require('node:fs');
const path = require('node:path');
const ts = require('typescript');
const vm = require('node:vm');

// Carrega os validadores TypeScript e seus imports locais sem gerar arquivos.
const cache = new Map();

function loadValidator(filePath) {
  const filename = path.resolve(filePath);
  if (cache.has(filename)) return cache.get(filename);
  const source = fs.readFileSync(filename, 'utf8');
  const compiled = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS } }).outputText;
  const exports = {};
  cache.set(filename, exports);
  vm.runInNewContext(compiled, {
    exports,
    require: relativePath => {
      if (!relativePath.startsWith('.')) throw new Error('Somente imports locais são esperados nos validadores.');
      return loadValidator(path.resolve(path.dirname(filename), `${relativePath}.ts`));
    },
  }, { filename });
  return exports;
}

module.exports = { loadValidator };
