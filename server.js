console.log("Starting server.js...");
require('dotenv').config();
const express = require('express');
const bodyParser = require('body-parser');
const Plivo = require('plivo');

const app = express();
app.use(bodyParser.urlencoded({ extended: true }));

const {
  PLIVO_AUTH_ID,
  PLIVO_AUTH_TOKEN,
  PLIVO_FROM_NUMBER,
  ASSOCIATE_NUMBER
} = process.env;

// BASE URL MUST BE PUBLIC (ngrok)
const BASE_URL = "https://727009c461b1.ngrok-free.app";

// WORKING AUDIO URL
const AUDIO_URL = "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3";

const client = new Plivo.Client(PLIVO_AUTH_ID, PLIVO_AUTH_TOKEN);

// -------------------------------------------------------------
// LEVEL 1 — Language Selection (GetInput)
// -------------------------------------------------------------
app.post('/ivr/entry', (req, res) => {
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<Response>
  <GetInput action="${BASE_URL}/ivr/language" method="POST" inputType="dtmf" digitInputs="1" timeout="7" redirect="true">
    <Speak>Welcome to InspireWorks demo. For English press 1. For Spanish press 2.</Speak>
  </GetInput>
  <Speak>No input received. Goodbye.</Speak>
</Response>`;

  res.type('text/xml');
  res.send(xml);
});

// -------------------------------------------------------------
// LEVEL 1 → Handle Language Selection
// -------------------------------------------------------------
app.post('/ivr/language', (req, res) => {
  const digit = req.body.Digits;

  if (digit === '1') {
    // English menu
    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<Response>
  <GetInput action="${BASE_URL}/ivr/english-action" method="POST" inputType="dtmf" digitInputs="1" timeout="7" redirect="true">
    <Speak>Thank you. Press 1 to play a short message. Press 2 to connect to our associate.</Speak>
  </GetInput>
  <Speak>No input received. Goodbye.</Speak>
</Response>`;
    return res.type('text/xml').send(xml);
  }

  if (digit === '2') {
    // Spanish menu
    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<Response>
  <GetInput action="${BASE_URL}/ivr/spanish-action" method="POST" inputType="dtmf" digitInputs="1" timeout="7" redirect="true">
    <Speak>Menu en Español. Oprima 1 para escuchar un mensaje. Oprima 2 para comunicarse con un asociado.</Speak>
  </GetInput>
  <Speak>No recibimos entrada. Adiós.</Speak>
</Response>`;
    return res.type('text/xml').send(xml);
  }

  // Invalid input
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<Response>
  <Speak>Invalid input. Returning to main menu.</Speak>
  <Redirect>${BASE_URL}/ivr/entry</Redirect>
</Response>`;
  res.type('text/xml').send(xml);
});

// -------------------------------------------------------------
// LEVEL 2 — English Actions
// -------------------------------------------------------------
app.post('/ivr/english-action', (req, res) => {
  const digit = req.body.Digits;

  if (digit === '1') {
    // Play your audio file
    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<Response>
  <Play>${AUDIO_URL}</Play>
  <Speak>Thank you for listening. Goodbye.</Speak>
</Response>`;
    return res.type('text/xml').send(xml);
  }

  if (digit === '2') {
    // Dial associate
    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<Response>
  <Speak>Connecting you to an associate. Please hold.</Speak>
  <Dial callerId="${PLIVO_FROM_NUMBER}">
    <Number>${ASSOCIATE_NUMBER}</Number>
  </Dial>
</Response>`;
    return res.type('text/xml').send(xml);
  }

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<Response>
  <Speak>Invalid selection.</Speak>
  <Redirect>${BASE_URL}/ivr/entry</Redirect>
</Response>`;
  res.type('text/xml').send(xml);
});

// -------------------------------------------------------------
// LEVEL 2 — Spanish Actions
// -------------------------------------------------------------
app.post('/ivr/spanish-action', (req, res) => {
  const digit = req.body.Digits;

  if (digit === '1') {
    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<Response>
  <Play>${AUDIO_URL}</Play>
  <Speak>Gracias por escuchar. Adiós.</Speak>
</Response>`;
    return res.type('text/xml').send(xml);
  }

  if (digit === '2') {
    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<Response>
  <Speak>Adios. Conectando con un asociado. Por favor espere.</Speak>
  <Dial callerId="${PLIVO_FROM_NUMBER}">
    <Number>${ASSOCIATE_NUMBER}</Number>
  </Dial>
</Response>`;
    return res.type('text/xml').send(xml);
  }

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<Response>
  <Speak>Selección inválida.</Speak>
  <Redirect>${BASE_URL}/ivr/entry</Redirect>
</Response>`;
  res.type('text/xml').send(xml);
});

// -------------------------------------------------------------
// START SERVER
// -------------------------------------------------------------
app.listen(process.env.PORT || 3000, () => {
  console.log("IVR server is running on port 3000 with absolute GetInput URLs");
});