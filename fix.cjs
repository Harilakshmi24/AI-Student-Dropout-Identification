const fs = require('fs');
function fix(file, trigger) {
    let content = fs.readFileSync(file, 'utf8');
    let lines = content.split(/\r?\n/);
    let res = [];
    let inBad = false;
    for (let line of lines) {
        if (line.replace(/\s/g, '').includes(trigger)) {
            inBad = true;
        }
        if (inBad) {
            let cleaned = "";
            for (let i = 0; i < line.length; i += 2) {
                cleaned += line[i];
            }
            res.push(cleaned);
        } else {
            res.push(line);
        }
    }
    fs.writeFileSync(file, res.join('\n'));
    console.log('Fixed', file);
}
fix('src/components/TopHeader.css', '.notification-wrapper');
fix('src/pages/Reports.css', '/*ModalStyles*/');
