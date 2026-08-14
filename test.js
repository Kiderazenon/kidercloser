const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');

const regex = /<script>([\s\S]*?)<\/script>/;
const match = html.match(regex);
if (match) {
    try {
        new Function(match[1]);
        console.log("Syntax is valid!");
    } catch (e) {
        console.error("Syntax Error: " + e);
        process.exit(1);
    }
}
