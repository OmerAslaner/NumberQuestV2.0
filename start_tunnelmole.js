import fs from 'fs';
import { tunnelmole } from 'tunnelmole';

async function publishUrl(url) {
  try {
    console.log("Publishing new URL to echoValue:", url);
    const response = await fetch('https://api.echovalue.dev/kv/default/gameurl', {
      method: 'POST',
      body: url.trim(),
      headers: {
        'x-token': 'EwUEYuOwgxiNjJpqUPXq'
      }
    });
    if (response.ok) {
      console.log("URL published successfully to echoValue!");
    } else {
      console.error("Failed to publish URL to echoValue, status:", response.status);
    }
  } catch (err) {
    console.error("Error publishing URL to echoValue:", err);
  }
}

async function start() {
  console.log("Starting Tunnelmole programmatic API...");
  try {
    const url = await tunnelmole({ port: 3000 }, true);
    console.log("TUNNELURL:" + url);
    fs.writeFileSync('tunnelmole_url.txt', url);
    console.log("Saved URL to tunnelmole_url.txt");
    await publishUrl(url);
  } catch (err) {
    console.error("Error starting tunnelmole API:", err);
  }
}

start();

// Keep alive
setInterval(() => {}, 60000);
