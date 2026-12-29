// takes a parameter from cli with path and replaces
// https://financialpanda.pl/ with https://financialpanda.org/

const fs = require('fs/promises');

const run = async () => {
    const path = process.argv[2];
    if(!path) {
        console.error('Please provide a path to the file');
        process.exit(1);
    }
    // fs promises read
    const file = await fs.readFile(path, 'utf8');
    // replace https://financialpanda.pl/ with https://financialpanda.org/
    let newFile = file.replace(/financialpanda\.pl/g, 'financialpanda.org');
    newFile = newFile.replace(/(app|grumpy)\.financialpanda\.org/g, '$1.financialpanda.pl');
    // .org is a copy of .pl, so search engines are told that the .pl pages are the original ones
    newFile = newFile.replace(/(<link rel="(?:canonical|alternate)"[^>]*)financialpanda\.org/g, '$1financialpanda.pl');
    // .org opens in English, so its Polish page is /pl/ (see prepare-root:org)
    newFile = newFile.replace('<a href="/" class="language-flag"', '<a href="/pl/" class="language-flag"');
    newFile = newFile.replace('class="navbar-brand navbar-logo" href="/"', 'class="navbar-brand navbar-logo" href="/pl/"');
    // write the file back
    console.log('writing')
    await fs.writeFile(path, newFile);
    console.log('done')
}
run();

