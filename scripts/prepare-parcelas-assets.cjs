const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const source = path.join(root, 'src/assets/parcelas');
const destination = path.join(root, 'src/agricultor/parcelas/assets');
const icons = fs.readdirSync(source).filter(file => file.endsWith('.svg')).sort();
const lines = icons.map(file => {
  const svg = fs.readFileSync(path.join(source, file), 'utf8');
  if (!svg.includes('<svg')) throw new Error(`Asset inválido: ${file}`);
  return `  ${JSON.stringify(path.basename(file, '.svg'))}: ${JSON.stringify(svg)},`;
});

fs.mkdirSync(destination, { recursive: true });
fs.writeFileSync(path.join(destination, 'icons.generated.ts'),
  `// Gerado por scripts/prepare-parcelas-assets.cjs. Não editar.\nexport const icons = {\n${lines.join('\n')}\n};\n`);
