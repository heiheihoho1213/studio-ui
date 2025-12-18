const fs = require('fs');
const shell = require('shelljs');
const chalk = require('chalk');
const util = require('./buildUtils.js');

const SRC_FOLDER = 'src';
const STYLE_DIR = process.argv[2] || 'publish/styles/';

shell.echo(chalk.green(`Styles`));
// Build sass
shell.mkdir(`-p`, `${STYLE_DIR}`);
shell.mkdir(`-p`, `${STYLE_DIR}/colors`);
shell.mkdir(`-p`, `${STYLE_DIR}/themes`);

const themes = fs.readdirSync('doc/assets/custom-themes')
.filter((sassFileName) => sassFileName.split('.').pop() === 'sass')
.map((sassFileName) => sassFileName.split('.')[0]);

themes.forEach((theme) => {
  const indexFile = `${SRC_FOLDER}/styles/themes/${theme}.sass`;
  const cssStr = util.buildSass(null, indexFile);
  fs.writeFileSync(`${STYLE_DIR}/themes/${theme}.css`, cssStr);

  shell.cp(`-Rf`, `${SRC_FOLDER}/styles/colors/${theme}.sass`, `${STYLE_DIR}/colors`);
  shell.cp(`-Rf`, `${SRC_FOLDER}/styles/themes/${theme}-util.sass`, `${STYLE_DIR}/themes`);
});
// Move util
['util', 'mixins', 'variables', 'overlay'].forEach((sassFile) => {
  shell.cp(`-Rf`, `${SRC_FOLDER}/styles/${sassFile}.sass`, `${STYLE_DIR}`);
});
