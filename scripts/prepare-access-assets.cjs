// Empacota os SVGs originais do Figma sem alterar seus caminhos ou dimensões.
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const names = {
  arrow: '27_54_imgIcone2', back: '27_89_imgVoltar', mail: '27_54_imgIcone',
  eye: '27_54_imgIcone1', user: '27_89_imgIcone', phone: '27_89_imgIcone2',
  building: '27_136_imgIcone', pin: '27_136_imgIcone1', checkbox: '27_136_imgSquareCheck',
  check: '27_136_imgIconeCheck', brand: '2021_1791_imgIconeSprout',
  sprout: '27_54_imgSprout', circleCheck: '2021_1791_imgIconeCircleCheck',
  buildingGreen: '2021_1791_imgIcone1', send: '2037_2612_imgIcone1',
  emailSuccess: '2037_2657_imgIcone', party: '2037_2695_imgIcone',
  info: '2037_2695_imgIconeInfo', infoBlue: '2037_2612_imgIconeInfo',
  warning: 'login-error',
};
const lines = Object.entries(names).map(([name, file]) => {
  const xml = fs.readFileSync(path.join(root, 'src/assets/acesso', file + '.svg'), 'utf8');
  if (!xml.includes('<svg')) throw new Error('Asset inválido: ' + file);
  return '  ' + name + ': ' + JSON.stringify(xml) + ',';
});
fs.writeFileSync(path.join(root, 'src/acesso/assets/icons.generated.ts'), '// Gerado por scripts/prepare-access-assets.cjs. Não editar.\nexport const icons = {\n' + lines.join('\n') + '\n};\n');
console.log('SVGs originais empacotados: ' + lines.length);
