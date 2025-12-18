const fs = require('fs');
const path = require('path');
const shell = require('shelljs');
const chalk = require('chalk');

const SRC_PATH = path.join(__dirname, '../src');
const DEST_PATH = path.join(__dirname, '../doc/studio-ui');

console.log('Watch Lib Changes', SRC_PATH);

fs.watch(SRC_PATH, {recursive: true}, function(eventType, filename) {
  const dirname = path.dirname(filename);

  const srcPath = path.join(SRC_PATH, filename);
  const destPath = path.join(DEST_PATH, filename);

  if (fs.existsSync(srcPath)) {
    shell.echo(chalk.green(`File change: ${srcPath}`));
    shell.cp(srcPath, destPath);
  } else {
    shell.echo(chalk.red(`File delete: ${srcPath}`));
    shell.rm(destPath);
  }

});
