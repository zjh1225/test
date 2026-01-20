
import util from 'node:util';
import { exec } from 'node:child_process';
const execPromise = util.promisify(exec);

execPromise('node -v').then((result) => {
    console.log(`stdout: ${result.stdout}`);
    console.error(`stderr: ${result.stderr}`);
}).catch((error) => {
    console.error(`exec error: ${error}`);
});

