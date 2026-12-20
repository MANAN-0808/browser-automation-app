# Security Policy

## Reporting a Vulnerability

If you discover a security vulnerability in Relay, **do not open a public GitHub issue**.

Instead, please report it privately to the repository maintainer via GitHub Security Advisories or email with:

- A clear description of the vulnerability and affected file(s)
- Steps to reproduce (non-destructive proof of concept)
- Potential impact

## Scope & Known Hardening Notes

Relay is currently maintained as a personal/single-org project. Before exposing it to untrusted multi-tenant users in production, ensure the following authorization boundaries are tightened:

- Enforce organization ownership checks on Trigger.dev run cancellations (`cancelWorkflowRunAction`).
- Enforce organization ownership checks on Browserbase session replay retrieval (`GET /api/replays/[sessionId]`).
- Scope Clerk user lookups to the caller's active organization (`POST /api/liveblocks/users`).
- Verify database deletion succeeded before deleting the corresponding Liveblocks room (`deleteWorkflowAction`).
- Validate URL schemes (`http:`/`https:`) before navigating in the `open-url` node.

## Secrets

Never commit `.env.local`, API keys, tokens, or database credentials. Use `.env.example` as a reference for required variable names.
