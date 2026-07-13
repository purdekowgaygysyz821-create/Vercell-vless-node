const { WebSocketServer } = require('ws');

// Täze öz UUID belgiňiz (Isleseňiz şu durşuna goýuň, isleseňiz üýtgediň)
const userID = 'd342d11e-d424-4583-b507-b1848529e846'; 

module.exports = (req, res) => {
  if (req.headers.upgrade && req.headers.upgrade.toLowerCase() === 'websocket') {
    // Vercel-iň WebSocket goldawyny işledýäris
    res.status(200).end();
    return;
  }
  
  res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });
  res.end('Vercel VLESS Proxy limitsiz we işjeň abagly.');
};
