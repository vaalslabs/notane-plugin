# <img src="assets/icon.svg" width="30" height="30" alt=""> Notane for AI apps

Find your tasks, edit a page or update a record from the AI app you already use.
One server, `https://mcp.notane.app/mcp`, and [one skill](skills/notane/SKILL.md)
work in all of them. You need an approved Notane account.

## Install

**Claude Code** (type these inside it, one at a time)

```text
/plugin marketplace add vaalslabs/notane-plugin
/plugin install notane@notane-plugin
```

**Codex** (in a terminal, then start a new session)

```text
codex plugin marketplace add vaalslabs/notane-plugin
codex plugin add notane@notane-plugin
codex mcp login notane
```

**Gemini CLI** (in a terminal)

```text
gemini extensions install https://github.com/vaalslabs/notane-plugin
```

**VS Code**: run **Chat: Install Plugin from Source** and enter
`https://github.com/vaalslabs/notane-plugin`.

**Claude, ChatGPT, Grok and other apps**: add a custom connector or MCP server with
the URL `https://mcp.notane.app/mcp` and sign in with OAuth. Your plan or your
organization's admin may decide whether you can add one.

**Any other app that reads [Agent Plugins](https://agent-plugins.org)** can load this
repository as it is: `plugin.json`, `mcp.json` and `skills/` are at its root.

## Connect

1. Ask, “Which Notane workspaces can I open?”
2. Follow the sign-in prompt. In Claude Code, if it doesn't appear, open `/mcp`,
   select the Notane server and choose **Authenticate**.
3. In your browser, sign in to Notane, review the request and choose **Connect**.
   Return to the app and repeat the question if needed.

The app handles OAuth. You don't need to paste a token or add a second server.
If you lose the connection, sign in again the same way.

## Choose what the app can do

The connection can read and write as you in every organization you belong to,
within your existing permissions. Use the app's own tool permissions to require
approval for changes or to turn off write tools.

To end access, open **Settings** in Notane and revoke the app from your
connected apps.

## Check the package

Run `node validate.mjs` from the repository root for the same offline checks as CI.
Testing sign-in requires a separate manual install.

[MIT license](LICENSE)
