
const mineflayer = require('mineflayer');

const bot = mineflayer.createBot({
  host: 'Smp-our.mcsh.gg',
  port: 25565,
  username: 'NexusBOT',
  version: '1.14',
  auth: 'offline'
});

bot.on('login', () => {
  console.log('NexusBOT entrou no servidor!');
});

bot.on('end', () => {
  console.log('NexusBOT desconectado.');
});

bot.on('error', (err) => {
  console.log('Erro:', err.message);
});
