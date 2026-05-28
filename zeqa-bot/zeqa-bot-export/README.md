# Zeqa Bedfight Tiers — Ticket Bot

## Requirements
- Node.js 18 or higher
- npm

## Setup

1. **Install dependencies**
   ```
   npm install
   ```

2. **Create your `.env` file** by copying `.env.example`:
   ```
   cp .env.example .env
   ```
   Then fill in your bot token and application ID.

3. **Register slash commands** (run once):
   ```
   npm run deploy
   ```

4. **Start the bot**:
   ```
   npm start
   ```

## Bot Permissions Required
When inviting the bot, make sure it has:
- `bot` scope
- `applications.commands` scope
- Permissions: Manage Channels, View Channels, Send Messages, Read Message History

## Commands
- `/setup` — Admin only. Posts the ticket panel with Partnership, Report, and Help buttons.

## Ticket Category
Tickets are created inside category ID `1509527992852811857`.
Support role: `1456894990897647648`
