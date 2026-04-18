# Slack Bot

A simple Slack bot built with Node.js and [Bolt](https://slack.dev/bolt-js/), Slack's official framework for building Slack apps.

## Features

- Connects to Slack via Socket Mode (no public URL needed for local dev)
- Responds to the `/hello` slash command
- Logs all messages received in channels the bot is in

## Project Structure

```
slack-bot/
├── bot.js          ← main bot logic
├── .env            ← your credentials (never commit this)
├── .env.example    ← credential template (safe to commit)
├── .gitignore      ← excludes node_modules, .env, logs, etc.
└── package.json
```

## Prerequisites

- Node.js v16+
- A Slack workspace where you have permission to install apps

## Setup

### 1. Create a Slack App

1. Go to [api.slack.com/apps](https://api.slack.com/apps)
2. Click **Create New App** → **From Scratch**
3. Give it a name and select your workspace

### 2. Configure Permissions

Under **OAuth & Permissions**, add the following **Bot Token Scopes**:

| Scope | Purpose |
|---|---|
| `chat:write` | Send messages |
| `commands` | Handle slash commands |
| `channels:history` | Read messages in channels |

### 3. Enable Socket Mode

1. Go to **Basic Information → App-Level Tokens**
2. Click **Generate Token and Scopes**
3. Add the `connections:write` scope and generate the token (starts with `xapp-`)
4. Go to **Socket Mode** and toggle it on

### 4. Add the /hello Slash Command

1. Go to **Slash Commands** → **Create New Command**
2. Set the command to `/hello`
3. Fill in a short description (e.g. "Say hello to the bot")
4. Save

### 5. Install the App to Your Workspace

1. Go to **OAuth & Permissions** → **Install to Workspace**
2. Authorize the app
3. Copy the **Bot User OAuth Token** (starts with `xoxb-`)

### 6. Configure Environment Variables

```bash
cp .env.example .env
```

Open `.env` and fill in your credentials:

```env
SLACK_BOT_TOKEN=xoxb-your-bot-token
SLACK_SIGNING_SECRET=your-signing-secret
SLACK_APP_TOKEN=xapp-your-app-token
PORT=3000
```

- `SLACK_BOT_TOKEN` — from **OAuth & Permissions**
- `SLACK_SIGNING_SECRET` — from **Basic Information**
- `SLACK_APP_TOKEN` — from **Basic Information → App-Level Tokens**

## Installation

```bash
npm install
```

## Running the Bot

```bash
npm start
```

You should see:

```
Slack bot is running on port 3000
```

## Usage

1. Invite the bot to a channel: `/invite @your-bot-name`
2. Type `/hello` — the bot will reply with a greeting
3. Send any message — the bot logs it to the console:

```
[Message] User=U012AB3CD Channel=C012AB3CD Text="hello world"
```

## Scripts

| Command | Description |
|---|---|
| `npm start` | Start the bot |
