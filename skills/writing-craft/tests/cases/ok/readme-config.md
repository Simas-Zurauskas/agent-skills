# invoice-sync

Copies paid invoices from Stripe to the accounting system every night.

## Configuration

| Setting | Value |
| --- | --- |
| Region | eu-west-2 |
| Domain | sync.example.com |
| Environment | production |
| Account | billing@example.com |

## Run it

1. Copy `.env.example` to `.env` and fill in the Stripe key.
2. Run `npm start`.

Open work is tracked in TODO.md at the repository root.
