const fs = require('fs');
const files = ['src/components/TopHeader.css', 'src/pages/Reports.css'];

for (const file of files) {
    let content = fs.readFileSync(file);

    // Create a new buffer collecting the valid characters.
    // We'll decode using utf-16le if possible, but the file might be mixed encoding.
    // Looking at the view_file, it looks like UTF-8 parsed with spaces, or maybe utf-16 pasted into utf-8.

    // Let's just read it as a string first.
    let str = fs.readFileSync(file, 'utf8');

    // It seems there are literally sequences like " . n o t i f i c a t i o n" or " \0.\0 \0n\0o\0t\0"
    // Let's replace zero characters.
    str = str.replace(/\0/g, '');

    // If it's literally spaces, we can detect if there's an excessive amount of ' x ' patterns
    // Alternatively, just replace any ' ' that falls between characters, but CSS has valid spaces.
    // Wait, if it's UTF-16 pasted as UTF-8, it's often full of \x00. Let's write that back.

    fs.writeFileSync(file + '.utf8', str);

    // Try another approach:
    let cleaned = '';
    for (let i = 0; i < str.length; i++) {
        // If we have a space and both surrounding characters are non-space
        cleaned += str[i];
    }
}
