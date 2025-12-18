const fs = require('fs');
const shell = require('shelljs');
const chalk = require('chalk');
const util = require('./buildUtils.js');

const DEST_PATH = 'doc/assets';
const INPUT_PATH = `${DEST_PATH}/custom-themes`;

shell.echo(chalk.green('Building custom theme sass files.'));

// Get the files
const themeFileNames = fs.readdirSync(INPUT_PATH)
.filter((sassFileName) => sassFileName.split('.').pop() === 'sass')
.map((sassFileName) => sassFileName.split('.')[0]);

themeFileNames.forEach((fileName) => {
  const indexFile = `${INPUT_PATH}/${fileName}.sass`;
  const cssStr = util.buildSass(null, indexFile);
  fs.writeFileSync(`${DEST_PATH}/${fileName}.css`, cssStr);
});

shell.echo(chalk.green('Finished building CSS.'));
