# SMS Sense: guide for testers

Thank you for helping test SMS Sense, an SMS app for Android that sorts your messages into folders, picks out bills, journeys and deliveries as reminders, and summarises bank and card messages.

This is an early test version (0.1.0). Setting it up takes about five minutes.

- **Getting the app:** the person who invited you to test will send you the download link for `app-release.apk`.
- **Sending feedback:** reply to the person who invited you, or use the [contact page](/contact).

## Before you start

- **You need** an Android phone running Android 8.0 or newer.
- **The app works fully offline.** It has no internet permission, so your messages cannot leave your phone.
- **Your existing messages are safe.** They stay in the phone's standard message store. You can switch back to your old SMS app at any time and they will all still be there.
- **Deleting is real.** If you delete a message in SMS Sense, it is deleted from the phone.
- **Picture and group messages (MMS) are not supported yet.** While SMS Sense is your default SMS app, you get a notification that one arrived but its content is not saved. If you rely on these, switch back to your old app after testing.
- **Turn off RCS chats first if you use Google Messages.** Open Google Messages > your profile picture > Messages settings > RCS chats, and turn it off. Otherwise chat messages people send you may be delayed while another app is the default. Turn it back on when you switch back.

## Step 1: Pause Play Protect

Android blocks apps that read SMS when they are installed from a file instead of the Play Store. To install a test version you have to pause this check for a minute.

1. Open the **Play Store**.
2. Tap your **profile picture** (top right), then **Play Protect**.
3. Tap the **gear icon** (top right).
4. Turn off **Scan apps with Play Protect** and confirm.

## Step 2: Install the app

1. Download `app-release.apk` from the link you were sent.
2. Open the downloaded file. If the phone asks, allow your browser or file manager to install apps.
3. Tap **Install**.

## Step 3: Turn Play Protect back on

Go back to **Play Store > profile picture > Play Protect > gear icon** and turn **Scan apps with Play Protect** on again. Do this now, before continuing.

## Step 4: Allow the app to become your SMS app

Android puts one more block on apps installed from a file. You have to trigger it once before you can lift it.

1. Open **SMS Sense** and tap **Get started**.
2. Tap **Set as default SMS app**. Android shows a message saying the app **was denied access**. This is expected. Close the message.
3. Open the phone's **Settings > Apps > SMS Sense**.
4. Tap the **three-dot menu** (top right) and choose **Allow restricted settings**. Confirm with your PIN or fingerprint.
5. Go back to SMS Sense and tap **Set as default SMS app** again. This time Android asks you to confirm; choose **SMS Sense**.

On some phones (Samsung, Xiaomi and others) the **Allow restricted settings** option is in a slightly different place on the same app page.

## Step 5: Finish setup

1. Allow the permissions the app asks for. **Contacts** shows names instead of numbers; **Notifications** lets the app alert you to new messages and reminders.
2. Wait while the app reads and sorts the messages already on your phone. This happens once and usually takes a few seconds.

## What to try

Use it as your normal SMS app for a few days. In particular:

- **Folders:** are messages in the right place (Personal, Transactions, Promotions)? Note any that are in the wrong folder.
- **Sending and receiving:** send a text, reply to one, and check new messages arrive with a notification.
- **One-time codes:** when an OTP arrives, is it easy to see and copy?
- **Reminders tab:** do bills, travel bookings and deliveries from your messages show up, with the right date and amount?
- **Finance tab:** do your bank accounts and cards appear, and do the "Spent" and "Received" totals look right?
- **Search:** can you find an old message by a word in it?
- **Everyday actions:** archive, delete, block a sender, pin a conversation, mark as read.

## How to report a problem

Please send:

1. Your **phone model** and **Android version** (Settings > About phone).
2. **What you did**, step by step.
3. **What happened**, and what you expected instead.
4. A **screenshot** if you can. Hide or crop anything private first: codes, account numbers, balances, names and phone numbers.

For a message that was sorted or read wrongly, the message text helps most. Replace private details with similar made-up ones (for example, change the amount and the account digits) before sending it.

## Switching back to your old SMS app

1. Open **Settings > Apps > Default apps > SMS app**.
2. Choose your previous app (for example, Messages).
3. If you turned off RCS chats in Google Messages, turn them back on.

To remove SMS Sense completely, uninstall it like any other app after switching back. Your messages stay on the phone.

## Installing a newer test version

Repeat steps 1 to 3 with the new file. It installs over the old version and keeps your settings. If the app stops being able to send or receive after an update, repeat step 4.
