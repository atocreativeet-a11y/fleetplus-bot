import { Context } from "telegraf";

export const startHandler = async (ctx: Context) => {
  await ctx.reply(
    "Welcome to Fleetplus. Find employees with similar work commutes in Addis Ababa."
  );

  await ctx.reply(
    "Use /register to set up your commute."
  );
};