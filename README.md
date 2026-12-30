# Love Heart Telegram Bot

This project runs the Telegram bot that sends a message with an inline button opening the existing Netlify Mini App.

## Hosting environment variables

Set these in the hosting provider's environment settings. Do not commit a real `.env` file.

- `BOT_TOKEN`: the token from @BotFather
- `WEB_APP_URL`: `https://teal-bonbon-e58144.netlify.app`
- `NODE_ENV`: `production` (optional)

## Start command

`npm start`

The bot uses long polling and exposes `/health` for a simple health check.
