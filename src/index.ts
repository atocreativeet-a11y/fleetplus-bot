import { Telegraf } from "telegraf";
import dotenv from "dotenv";
import LocalSession from "telegraf-session-local";
import { startHandler } from './handlers/start.handler.js'
dotenv.config();

const bot = new Telegraf(process.env.BOT_TOKEN!);

bot.use(
  new LocalSession({
    database: "session_db.json"
  }).middleware()
);

bot.start(startHandler);

bot.launch();

console.log("Fleetplus bot is running...");