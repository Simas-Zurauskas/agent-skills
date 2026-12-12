# Booking app handover

The app is live at book.example.com and runs on one AWS account that you own. To keep it running you need to renew the domain each March and pay the AWS bill, about 40 € a month. Everything else is automatic.

## Systems and accounts

| Service | What it does | Owner | Monthly cost |
| --- | --- | --- | --- |
| AWS (eu-west-2) | Hosts the app and the database | You | about 35 € |
| Postmark | Sends booking emails | You | 5 € |
| Namecheap | Domain book.example.com | You | 12 € a year |

## Deploying a change

1. Merge the change into the main branch on GitHub.
2. Wait for the build check to turn green, usually four minutes.
3. Open the Actions tab and run the deploy workflow.

If the deploy fails, the previous version keeps running, so nobody sees a broken site. Send the failed run's link to the developer who maintains the app.

## Known issues

Booking confirmation emails can take up to ten minutes when Postmark is slow. Customers still receive them, and the booking is saved as soon as they press Book.
