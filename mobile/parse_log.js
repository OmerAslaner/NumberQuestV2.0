const fs = require('fs');
const zlib = require('zlib');

let buffer = fs.readFileSync('C:/Users/Omar/Desktop/numberquest/mobile/eas_build_log_clean.txt');

if (buffer[0] === 0x1f && buffer[1] === 0x8b) {
  console.log("File is indeed GZIP compressed! Decompressing...");
  try {
    buffer = zlib.gunzipSync(buffer);
  } catch (err) {
    console.error("Gunzip failed:", err);
  }
} else {
  console.log("File is not GZIP compressed. Magic bytes:", buffer.slice(0, 4));
}

const raw = buffer.toString('utf8');
const lines = raw.split('\n');

const parsed = [];
lines.forEach((line) => {
  if (!line.trim()) return;
  try {
    const obj = JSON.parse(line);
    if (obj.msg) {
      parsed.push(obj.msg);
    } else {
      parsed.push(line);
    }
  } catch (e) {
    parsed.push(line);
  }
});

fs.writeFileSync('C:/Users/Omar/Desktop/numberquest/mobile/gradle_errors.txt', parsed.join('\n'), 'utf8');
console.log('Parsed log count:', parsed.length);
