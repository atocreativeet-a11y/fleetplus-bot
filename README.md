# Fleetplus Telegram Carpool Bot

MVP Telegram bot for matching employees with similar home → work commute routes in Addis Ababa.

## Setup

1. Install dependencies
npm install

2. Setup env
Copy .env.example to .env

3. Run Prisma migration
npx prisma migrate dev --name init

4. Run development server
npm run dev