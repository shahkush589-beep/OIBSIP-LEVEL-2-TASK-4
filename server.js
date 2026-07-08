const express = require('express');
const path = require('path');
const dotenv = require('dotenv');

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;
const REALM = process.env.REALM || 'Midgard';
const DEVELOPER = process.env.DEVELOPER || 'Kratos';
const THEME = process.env.THEME || 'Ragnarok';

// Try to load picocolors for stylized CLI text, fallback to plain text if not installed yet
let pc;
try {
  pc = require('picocolors');
} catch (e) {
  // Simple fallback formatter mimicking picocolors
  pc = {
    red: (s) => `\x1b[31m${s}\x1b[0m`,
    green: (s) => `\x1b[32m${s}\x1b[0m`,
    yellow: (s) => `\x1b[33m${s}\x1b[0m`,
    blue: (s) => `\x1b[34m${s}\x1b[0m`,
    cyan: (s) => `\x1b[36m${s}\x1b[0m`,
    magenta: (s) => `\x1b[35m${s}\x1b[0m`,
    bold: (s) => `\x1b[1m${s}\x1b[0m`,
    dim: (s) => `\x1b[2m${s}\x1b[0m`,
    bgRed: (s) => `\x1b[41m${s}\x1b[0m`,
    bgBlue: (s) => `\x1b[44m${s}\x1b[0m`
  };
}

// Serve static files from current directory
app.use(express.static(path.join(__dirname)));

// API endpoints (optional mock helper)
app.get('/api/realm-info', (req, res) => {
  res.json({
    realm: REALM,
    developer: DEVELOPER,
    theme: THEME,
    status: 'RAGNAROK_ONLINE'
  });
});

app.listen(PORT, () => {
  const batQuoteList = [
    "I am vengeance. I am the night. I am Batman!",
    "It's not who I am underneath, but what I do that defines me.",
    "A hero can be anyone, even a man doing something as simple as putting a coat on a young boy's shoulders.",
    "Why do we fall, Bruce? So that we can learn to pick ourselves up.",
    "The night is darkest just before the dawn. And I promise you, the dawn is coming.",
    "Everything's impossible until somebody does it.",
    "Sometimes the truth isn't good enough, sometimes people deserve more. Sometimes people deserve to have their faith rewarded."
  ];
  
  const randomQuote = batQuoteList[Math.floor(Math.random() * batQuoteList.length)];

  console.clear();
  console.log(pc.yellow(pc.bold("\n  🦇🦇🦇🦇🦇🦇🦇🦇🦇🦇🦇🦇🦇🦇🦇🦇🦇🦇🦇🦇🦇🦇🦇🦇🦇🦇🦇🦇🦇🦇🦇🦇🦇🦇🦇🦇🦇🦇🦇🦇🦇🦇🦇🦇🦇🦇🦇🦇🦇🦇🦇🦇🦇🦇")));
  console.log(pc.yellow(pc.bold(`
     ____   ___  ______ __  ___ ___   _   __
    / __ ) /   |/_  __//  |/  //   | / | / /
   / __  |/ /| | / /  / /|_/ // /| |/  |/ / 
  / /_/ // ___ |/ /  / /  / // ___ // /|  /  
 /_____//_/  |_/_/  /_/  /_//_/  |_/_/ |_/   
  `)));
  console.log(pc.yellow(pc.bold("  🦇🦇🦇🦇🦇🦇🦇🦇🦇🦇🦇🦇🦇🦇🦇🦇🦇🦇🦇🦇🦇🦇🦇🦇🦇🦇🦇🦇🦇🦇🦇🦇🦇🦇🦇🦇🦇🦇🦇🦇🦇🦇🦇🦇🦇🦇🦇🦇🦇🦇🦇🦇🦇🦇\n")));
  
  console.log(`  ${pc.bgBlue(pc.bold(" MAINFRAME STATUS "))}  ${pc.green("Online & Encrypted")}`);
  console.log(`  ${pc.bgRed(pc.bold(" SECTOR REALM     "))}  ${pc.cyan(REALM)}`);
  console.log(`  ${pc.bold("  Developer       ")}   : ${pc.yellow(DEVELOPER)}`);
  console.log(`  ${pc.bold("  Theme           ")}   : ${pc.yellow(THEME)}`);
  console.log(`  ${pc.bold("  Port            ")}   : ${pc.cyan(PORT)}`);
  console.log(`  ${pc.bold("  Terminal URL    ")}   : ${pc.blue(`http://localhost:${PORT}`)}`);
  console.log("");
  console.log(`  ${pc.dim("-----------------------------------------------------------------------")}`);
  console.log(`  ${pc.yellow(pc.bold("BATMAN:"))} ${pc.cyan(`"${randomQuote}"`)}`);
  console.log(`  ${pc.dim("-----------------------------------------------------------------------")}`);
  console.log(pc.cyan(`\n  [${new Date().toLocaleTimeString()}] Monitoring Wayne Enterprise network...`));
});
