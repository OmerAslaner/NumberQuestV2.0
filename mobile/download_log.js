const https = require('https');
const fs = require('fs');
const zlib = require('zlib');

const url = "https://storage.googleapis.com/eas-workflows-production/logs/9699fb7d-91a8-46b8-8304-6401379b97e0/67ad6826-d9a6-4c68-8983-0d51cf4afbe1/2026-07-16T06%3A59%3A28Z-a4ffc8a0-82e3-4be3-8329-b750c05bfa8a.txt?X-Goog-Algorithm=GOOG4-RSA-SHA256&X-Goog-Credential=www-production%40exponentjs.iam.gserviceaccount.com%2F20260716%2Fauto%2Fstorage%2Fgoog4_request&X-Goog-Date=20260716T070215Z&X-Goog-Expires=900&X-Goog-SignedHeaders=host&X-Goog-Signature=ba5ee44bd61295adcf111f92f5b4475e6566c9e9ea1880ff762c96e834de601e171faf8ea9037162eb0f3b49595833fde73e84360cd5c18d9f66a0c03b56bdb084811aee7edf61b5f4eacdd3fb76852cd1e2e870150110b4814b36af453b7cc5ebda5072b286689c502a5ccdeb7ffad26b6d9a6e7f546125e7f6ecaeadc656f08088dea586afc2c6c483083ddbe83674b38600034a9c23afdeedfbc31ba20f15e7268e9ff3fcceed577fe96f4f48577940c3faae8b9520fcda84f6626da42a0ef12dc2ab3066c539f9c0bebfbad7bc6cf58a12ae6f29de60193085aaee1c7e0617042379d38a7829f25a87169327eb8a8f7d01944023813ad8a34dcefebbde49";

https.get(url, (res) => {
  let stream = res;
  const encoding = res.headers['content-encoding'];
  
  if (encoding === 'gzip') {
    stream = res.pipe(zlib.createGunzip());
  } else if (encoding === 'br') {
    stream = res.pipe(zlib.createBrotliDecompress());
  } else if (encoding === 'deflate') {
    stream = res.pipe(zlib.createInflate());
  }

  const chunks = [];
  stream.on('data', (chunk) => {
    chunks.push(chunk);
  });
  
  stream.on('end', () => {
    const buffer = Buffer.concat(chunks);
    fs.writeFileSync('C:/Users/Omar/Desktop/numberquest/mobile/eas_build_log_clean.txt', buffer);
    console.log('Download and decompression complete (' + encoding + ')');
  });
}).on('error', (err) => {
  console.error(err);
});
