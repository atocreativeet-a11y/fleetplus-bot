import { Context } from "telegraf";

export const registerHandler = async (ctx: Context) => {
  await ctx.reply("Please send your full name.");
};