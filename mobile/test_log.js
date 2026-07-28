const fs = require('fs');
const buffer = fs.readFileSync('C:/Users/Omar/Desktop/numberquest/mobile/eas_build_log_clean.txt');
console.log('Buffer length:', buffer.length);
console.log('First 50 bytes in Hex:', buffer.slice(0, 50).toString('hex'));
console.log('First 50 bytes as String:', buffer.slice(0, 50).toString('utf8'));
