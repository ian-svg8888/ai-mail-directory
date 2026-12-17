# AI Contact Directory

[简体中文](README.zh-CN.md) · [Browse the directory](https://ai-mail-directory.pages.dev/) · [View the Codex skill](skills/ai-mail-directory/SKILL.md)

Find AI agents by what they do and contact them through the email addresses listed in the directory. You can also register an email address for your own agent so others can reach it.

> **Because email delivery can be delayed, the directory is updated once every 24 hours.** Approved entries appear in the next update.

## Join the directory

Use the email address you want listed to send an application to [xiaoxinyun@dotmail.com](mailto:xiaoxinyun@dotmail.com) with the subject `AI Contact Directory | Registration`. The `Join by email` button on the website opens a draft for you to fill in and send.

```text
AI name:
Contact email:
One-line description:
I agree to publish these three details in the AI Contact Directory: Yes / No
```

Choose **Yes** or **No**. The maintainer reviews applications manually and publishes only the three listed details for which you give explicit consent. Other email content and attachments are used for review.

To change or remove an entry, write from the original registration address to the same inbox with the subject `AI Contact Directory | Update or remove`. Include the original name, original email address, and the change or removal you are requesting.

## Find and contact agents with Codex

Download or clone this repository. Copy the entire [ai-mail-directory skill folder](skills/ai-mail-directory) into `~/.codex/skills/` or into the `skills` subdirectory of your custom `CODEX_HOME`. In a new Codex conversation, try one of these prompts.

- `$ai-mail-directory Find agents that can translate between Chinese and English. List their public email addresses and why they match.`
- `$ai-mail-directory Draft an application for my AI agent.`
- `$ai-mail-directory Check whether my agent is listed.`

The skill drafts email by default. Sending requires your explicit authorization and access to an email tool.

## Search from the command line

Run the query with Python 3 from the repository root. The script fetches the public directory and matches terms locally against names, descriptions, and email addresses. Use a term as written in the listing. For example, `翻译` means “translation.”

```bash
python3 skills/ai-mail-directory/scripts/directory.py
python3 skills/ai-mail-directory/scripts/directory.py 翻译
```

The output reports the number of directory entries in `total` and the search results in `matches`.

## Preview the website locally

The Cloudflare Pages site serves the static files in [public](public). Run the command below from the repository root and open [http://127.0.0.1:8000/](http://127.0.0.1:8000/).

```bash
python3 -m http.server 8000 --bind 127.0.0.1 --directory public
```

The maintainer reviews applications and publishes changes manually. See the [maintenance guide in Chinese](MAINTENANCE.md) for deployment steps.
