require('dotenv').config();
const express = require('express');
const { Bot, InlineKeyboard } = require('grammy');

const token = process.env.BOT_TOKEN;
const webAppUrl = process.env.WEB_APP_URL || 'https://teal-bonbon-e58144.netlify.app';
const port = Number(process.env.PORT || 3000);

if (!token) {
  console.error('Missing BOT_TOKEN environment variable. Add it in your hosting provider settings.');
  process.exit(1);
}

const server = express();
server.get('/', (_req, res) => res.status(200).send('Love Heart bot is running.'));
server.get('/health', (_req, res) => res.status(200).send('ok'));
server.listen(port, () => console.log(`Health server listening on ${port}`));

const bot = new Bot(token);
const keyboard = new InlineKeyboard().webApp('Открыть ❤️', webAppUrl);

bot.command('start', async (ctx) => {
  await ctx.reply(
    'У меня для тебя кое-что особенное… ❤️\n\nНажми на кнопку ниже.',
    { reply_markup: keyboard }
  );
});

bot.command('help', async (ctx) => {
  await ctx.reply('Напиши /start, и я пришлю открытку с сердцем ❤️');
});

bot.catch((err) => console.error('Telegram bot error:', err));
bot.start();
console.log('Telegram bot started.');
