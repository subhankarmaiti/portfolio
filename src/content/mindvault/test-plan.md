# MindVault — Manual Test Plan

Version under test: **0.1.0** (Android release build, app id `com.maitlabs.mindvault`)

This document is for anyone helping to test MindVault by hand. It has three parts:

1. [What MindVault offers](#1-what-mindvault-offers) — read this first, so you know what the app is supposed to do.
2. [Before you start](#2-before-you-start) — setup, and things that are known and don't need reporting.
3. [Test cases](#3-test-cases) — what to try and what should happen, area by area.

At the end there is a [bug report template](#4-how-to-report-a-problem) and a [sign-off table](#5-sign-off).

You don't have to run everything. Pick the areas assigned to you, or work top to bottom. Each test takes one to three minutes.

---

## 1. What MindVault offers

MindVault is a private memory assistant. You put things into it — notes, photos, documents, receipts, links, things you say — and it works out what they are, files them, and helps you find them or act on them later. Everything is stored on the phone and encrypted there. Nothing is uploaded unless you turn on Google Drive backup yourself.

### Getting things in (capture)

| You can… | How |
|---|---|
| Type a note | Capture button > Text |
| Take a photo of anything | Capture > Camera > Photo |
| Photograph a document or receipt | Capture > Camera > Document or Receipt. These are also filed in the Document Vault |
| Scan a QR code or barcode | Capture > Camera > Scan. Works offline |
| Pick an image from the gallery | Capture > Image |
| Import a PDF | Capture > Document |
| Save a web link | Capture > Link. The page title is fetched once |
| Say it | Capture > Voice, or the microphone on Home and Ask |
| Share from another app | Use any app's Share button and choose MindVault (text, links, images, PDFs) |

### What it works out for you

- **Reads text in photos and PDFs** on the phone (no internet needed).
- **Picks out facts**: dates, amounts of money, phone numbers, emails, links, flight numbers, product names, serial numbers.
- **Chooses a category** (Memories, Images, Documents, Receipts, Travel, Shopping, Warranty, Notes) and **suggests tags**.
- **Shows related memories** on each memory's page.

### Finding things again

- **Search** across everything you saved, with filters for type, date (including a custom date range) and category.
- **Ask MindVault** a question in plain words ("Where did I park?", "When does my warranty expire?", "How much did I spend this month?") and get an answer taken from your own memories, with the source shown.
- **Library** to browse by category, **Activity** to see what you did recently.

### Acting on things

- **Reminders** at any date and time, repeating daily, weekly, monthly or yearly, with a notification you can tap to open the reminder.
- **Add to Calendar** — puts a real event in the phone's calendar.
- **Share** a memory or a document through the phone's share sheet.
- **Voice commands**: "Remember…", "Remind me to… tomorrow at 8 AM", "Schedule a meeting with… on Friday at 3 pm", or just ask a question. Answers can be read aloud.

### Documents, receipts and warranties

- **Document Vault**: every imported or photographed document, with a viewer (pages, zoom, search inside the document, bookmark, share).
- **Warranty tracking**: when a document states a purchase date and a warranty period, MindVault works out the expiry date, shows how long is left, flags it on Home when it is close, and sends a heads-up 30, 7 and 1 day before.
- **Expenses**: receipts add up into this month's spend, by shop and by month.

### Privacy, backup and your data

- **On-device and encrypted**: files are encrypted on the phone.
- **Google Drive backup (optional)**: end-to-end encrypted with a password or a 64-digit key that only you have. Manual, daily, weekly or monthly. Restore on the same or a new phone.
- **Your data**: see storage used, clear cache, export your memories to a file, delete by category, delete everything.
- **Settings**: light/dark appearance, AI mode (Fast / Smart / Battery Saver), memory mode (Manual / Suggested / Automatic), voice language and spoken replies, notification switches.

### Not in this version

- iPhone build (the code exists but has not been run on a device).
- Shopping lists and clipboard suggestions.
- Notifications other than reminders and document-expiry alerts.

---

## 2. Before you start

### Setup

| | |
|---|---|
| Phone | Android 8 or newer. Please note the model and Android version in your results |
| Install | Install the APK you were sent. If Android warns about installing from an unknown source, allow it for that one install |
| Fresh start | For a clean run, uninstall any older MindVault first (this deletes its data) |
| Google Drive tests | Your Google account must be added as a test user by the developer first. Send them your Gmail address before testing section O |
| Things to have ready | A paper receipt or bill, any printed document, a QR code (any website QR works), a PDF on the phone, a photo in the gallery |

### Permissions the app will ask for

It asks only when a feature first needs it: camera, microphone, notifications, calendar. Please also try **denying** one of them at least once (test N-06).

### Known and expected — no need to report

- **Reminders can be late.** On Android 12 and newer a reminder may arrive several minutes late, and on some phones up to an hour late. To test exact timing, open the phone's Settings > Apps > MindVault > "Alarms & reminders" and allow it.
- **Voice recognition depends on the phone.** It uses the phone's own speech service. Without an offline language pack it may need internet.
- **Dates need a four-digit year** to be recognised (write "12 March 2027", not "12/3/27").
- **A saved link keeps the page title only**, not the page's contents.
- **Export contains memories only** (not photos or files) and cannot be imported back. Google Drive backup is the full backup.
- **Only the newest cloud backup can be restored.**
- **The APK is large** (about 75 MB) because the text and barcode readers are built in.

### How to mark results

Each test has an ID. Record **Pass**, **Fail** or **Blocked** (could not be tried) against the ID. For a Fail, fill in the template in section 4.

---

## 3. Test cases

### A. First launch and onboarding

| ID | What to do | What should happen |
|---|---|---|
| A-01 | Install and open the app for the first time | A short splash, then a Welcome screen with **Get Started** and **Restore Backup** |
| A-02 | Tap **Get Started** and go through every step with Next (how it works, privacy, AI choice, voice, backup, permissions) | Each step opens; Back returns to the previous step; the last step lands on Home |
| A-03 | Uninstall, reinstall, tap Get Started, then **Skip walkthrough** | Goes straight to Home |
| A-04 | Close the app completely and open it again | Opens on Home. Onboarding is not shown again |
| A-05 | During onboarding, change the AI and voice choices, finish, then open Settings | Settings shows the choices you made |

### B. Home and navigation

| ID | What to do | What should happen |
|---|---|---|
| B-01 | Look at Home with nothing saved | A greeting that matches the time of day, empty-state messages, no fake sample data |
| B-02 | Tap each tab at the bottom: Home, Library, Activity, Ask AI | Each opens. Tapping the current tab again does nothing odd |
| B-03 | Tap the search icon and the settings icon at the top | Search and Settings open; Back returns to Home |
| B-04 | After saving a few memories (section C), return to Home | They appear under **Recently Captured**; tapping one opens it; **See all** opens the full list |
| B-05 | Tap one of the suggested questions on Home | Opens Ask with that question answered or "couldn't find that" |
| B-06 | From deep inside the app, press the phone's Back button repeatedly | Steps back one screen at a time to Home, then leaves the app. It never lands on a finished form or a duplicate screen |

### C. Text notes

| ID | What to do | What should happen |
|---|---|---|
| C-01 | Capture > Text. Type `Parked at level P3, column 27` and tap **Save Memory** | The memory opens, showing your text, "Just now" and source "Typed note" |
| C-02 | Save: `Dentist appointment on 14 November 2026, call 9876543210, email clinic@example.com` | Under **Extracted information**: the date, the phone number and the email |
| C-03 | Save: `Paid Rs 2,499 at Amazon for headphones on 3 October 2026` | An amount and a date are extracted |
| C-04 | In New Memory, leave the text empty | **Save Memory** cannot be used |
| C-05 | Type a note, pick a different **Category**, add a tag with **+ Add tag**, save | The memory shows that category and tag |
| C-06 | Type a very long note (paste several paragraphs) and save | Saves and opens; the full text is under **Original content** |
| C-07 | In New Memory tap **Speak instead** and say a sentence | Your words are added to the text field |

### D. Camera, photos and scanning

| ID | What to do | What should happen |
|---|---|---|
| D-01 | Capture > Camera for the first time | Android asks for camera permission; after allowing, a live preview with modes **Photo / Document / Receipt / Scan** |
| D-02 | Photo mode: take a picture, then **Save** on the review screen | The photo is upright (not rotated), then the memory opens showing a thumbnail |
| D-03 | On that memory, tap the thumbnail | The photo opens full screen. Pinch zooms, dragging moves it, double-tap zooms in and out, the X closes it |
| D-04 | On the review screen tap **Retake** | Returns to the camera; nothing was saved |
| D-05 | Document mode: photograph a printed page with clear text and save | The text from the page appears in the memory; facts in it (dates, amounts) are extracted |
| D-06 | Receipt mode: photograph a receipt and save | Saved under Receipts; amount and date are picked out where readable |
| D-07 | After D-05 and D-06, open Library > Documents | Both appear in the Document Vault and open in the viewer showing the photo |
| D-08 | Review screen: tap **Add note**, type something, save | The note is kept with the memory |
| D-09 | Scan mode: point at a QR code that contains a web link | A result sheet appears with the link and suitable actions (open, copy, **Save to vault**, **Scan another**) |
| D-10 | Scan mode: scan a product barcode | The number is shown; it can be copied or saved |
| D-11 | Turn on aeroplane mode and repeat D-09 | Scanning still works |
| D-12 | Tap the switch-camera and flash controls | The camera flips; the flash setting changes |
| D-13 | In the camera tap **Import** | The gallery picker opens |

### E. Gallery images, PDFs and links

| ID | What to do | What should happen |
|---|---|---|
| E-01 | Capture > Image, pick a screenshot containing text, save without typing anything | Saves; the text in the image becomes the content; a category is chosen for you |
| E-02 | Capture > Document, pick a PDF, save without typing anything | Saves; the PDF's text is the content; it appears in the Document Vault |
| E-03 | Import a PDF that states a purchase date and warranty, for example text containing `Purchase date: 12 March 2026` and `Warranty: 2 years` | The document shows an expiry date, "Expires in N days", and product/serial number if present |
| E-04 | Capture > Link, paste a web address, save (with internet) | Saved with the page's title |
| E-05 | Repeat E-04 in aeroplane mode | Still saves, using the address itself. No error, no hang |
| E-06 | Start Capture > Image, then cancel the picker | Returns without saving and without crashing |

### F. Sharing into MindVault from other apps

| ID | What to do | What should happen |
|---|---|---|
| F-01 | In a browser, Share a page and choose MindVault | MindVault opens a new memory with the link filled in |
| F-02 | In any app, select text, Share > MindVault | A new memory with that text |
| F-03 | In the gallery, share one photo to MindVault | A new memory with the photo attached |
| F-04 | In the gallery, select several photos and share to MindVault | Handled without a crash; the photos are offered for saving |
| F-05 | In a files app, share a PDF to MindVault | A new memory with the PDF attached |
| F-06 | Repeat F-01 when MindVault is completely closed, and again when it is open in the background | Works both ways |

### G. Viewing, editing and deleting memories

| ID | What to do | What should happen |
|---|---|---|
| G-01 | Open any memory | Title, content, source, time, extracted information and tags are shown |
| G-02 | Tap **Edit**, change the text and a tag, save | The memory shows the changes. Back goes to where you came from, not to the editor |
| G-03 | Edit a memory that has a photo or PDF, then reopen it | The photo/PDF is still attached (this was once a bug — please check carefully) |
| G-04 | Tap **Share** | The phone's share sheet opens with the memory's text, and its file if it has one |
| G-05 | Tap **Delete**, then cancel | Nothing is deleted |
| G-06 | Tap **Delete** and confirm | The memory is gone from Home, Library and Search. Its document (if any) is gone from the Document Vault |
| G-07 | On a memory with related ones, open a related memory and **View map** | Both open; Back returns correctly |
| G-08 | Open the Activity tab after the steps above | Recent saves and actions are listed, newest first; an entry opens its details and its memory |
| G-09 | From an Activity entry, edit the memory and save, then press Back | Back does not return to the editor |

### H. Search

| ID | What to do | What should happen |
|---|---|---|
| H-01 | Search for a word that is in one of your memories | The memory is listed. Tapping it opens it |
| H-02 | Search for a word that appears only inside a photographed document | It is found |
| H-03 | Search for something you never saved | "No results" with a helpful message |
| H-04 | Type a search, open **Filters**, choose a Type, Apply | Only that type remains; the filter count shows on the button |
| H-05 | Filters > Date > **Today**, then **This Week** | Only memories saved in that period |
| H-06 | Filters > Date > **Custom Range**, pick a start and end day, OK, Apply | Only memories saved within those days. The chosen range is shown in the filter sheet |
| H-07 | Filters > **Clear** | All results return |
| H-08 | Search for something, press the keyboard's search key, go back, open Search again | The search is offered under recent searches. Half-typed words are not |
| H-09 | Search in aeroplane mode | Works exactly the same |

### I. Ask MindVault

Save these first if you have not: the parking note from C-01, a receipt (C-03 or D-06), a warranty document (E-03).

| ID | What to do | What should happen |
|---|---|---|
| I-01 | Ask AI tab: `Where did I park?` | Answers with the parking note and shows which memory it came from |
| I-02 | Tap the source shown under the answer | That memory opens |
| I-03 | Ask: `When does my warranty expire?` | Answers from the warranty document |
| I-04 | Ask: `How much did I spend this month?` | A total taken from your receipts |
| I-05 | Ask about something you never saved, e.g. `What is my passport number?` | Says it couldn't find that. It must not invent an answer |
| I-06 | Tap the microphone in Ask and speak a question | The question is filled in and answered |
| I-07 | Tap each suggested question | Each gives an answer or a clear "couldn't find" |

### J. Reminders

| ID | What to do | What should happen |
|---|---|---|
| J-01 | Home > Upcoming Reminders > **See all** > New reminder. Enter a title, leave the default time, **Create Reminder** | "Reminder created" with the date and time; it appears in the Reminders list and on Home |
| J-02 | First reminder only | Android asks to allow notifications |
| J-03 | Create a reminder for **Today**, **Pick time** = 3 minutes from now | A notification with the reminder's title appears around that time (see "Known and expected" about lateness) |
| J-04 | Tap that notification | The app opens on that reminder, not just on Home. Try it with the app closed and with it open |
| J-05 | Create a reminder with a time in the past | Refused with "That time has already passed" |
| J-06 | Create a reminder with the **Notification** switch off, 3 minutes ahead | It is listed, but no notification arrives |
| J-07 | Use **Pick date** to choose a date next month, and **Pick time** for an odd time like 6:45 AM | The reminder shows exactly that date and time |
| J-08 | Open a reminder > **Edit**, change the time, save | The new time is shown, and the notification comes at the new time only |
| J-09 | **Mark Complete** on a reminder due in a few minutes | It moves to completed; no notification arrives |
| J-10 | **Delete** a reminder due in a few minutes | It disappears; no notification arrives |
| J-11 | On "Reminder created" tap **Undo** | The reminder is removed |
| J-12 | Create a **Daily** reminder 3 minutes ahead. After it fires, open it | Its next time is tomorrow at the same time |
| J-13 | Create a **Monthly** reminder for today's date, 3 minutes ahead. After it fires, open it | Next time is the same day next month, same time |
| J-14 | Create a reminder 10 minutes ahead, restart the phone, wait | The notification still arrives |
| J-15 | Open a memory > **Add Reminder** | The reminder form opens with the memory's title filled in; the saved reminder links back to the memory |
| J-16 | Settings > Notifications: turn **Reminders** off. Create a reminder 3 minutes ahead | No notification. Turn it back on: later reminders notify again |

### K. Calendar

| ID | What to do | What should happen |
|---|---|---|
| K-01 | Open a memory > **Add to Calendar**. Choose a date, time and duration, save | Android asks for calendar permission the first time; then the event is confirmed |
| K-02 | Open the phone's own Calendar app | The event is there with the right title, day, time and length |
| K-03 | Deny the calendar permission when asked | A clear message; no crash; nothing is added |
| K-04 | Scan a QR code containing an event, or photograph a flight ticket, and use the offered Add to Calendar | The event form opens pre-filled |

### L. Voice

| ID | What to do | What should happen |
|---|---|---|
| L-01 | Home > microphone (first time) | Android asks for microphone permission; then "Listening…" |
| L-02 | Say: `Remember I left the spare key with Priya` | Confirms it was saved; the memory exists with those words |
| L-03 | Say: `Where did I park?` | Answers from your parking note |
| L-04 | Say: `Remind me to call mom tomorrow at 8 AM` | "Reminder set: call mom — Tomorrow at 8:00 AM". The reminder has exactly that time |
| L-05 | Say: `Remind me to check the oven in 2 minutes` | A reminder two minutes from now; the notification arrives |
| L-06 | Say: `Remind me on Friday at 4:30 PM to submit the report` | Reminder on the coming Friday at 4:30 PM, titled "submit the report" |
| L-07 | Say: `Remind me to water the plants` (no time) | A reminder is set for a sensible later time today or tomorrow morning. It must not fail |
| L-08 | Say: `Schedule a meeting with Sam tomorrow at 3 PM` | An event "Meeting with Sam" tomorrow 3:00–4:00 PM in the phone's calendar (the phone needs a calendar account, and calendar permission is asked the first time) |
| L-09 | On the voice screen tap the suggestion shown under "Try saying", and one of the small suggestion pills | The suggestion is used straight away |
| L-10 | Tap the keyboard button on the voice screen | Switches to typing a note |
| L-11 | Say nothing after the microphone starts | "Didn't catch that — try again", and the microphone can be restarted |
| L-12 | Settings > Voice: turn **Speech recognition** off. Try the microphone on Home, in Ask, and **Speak instead** | Each says voice capture is turned off and how to turn it on. None of them listens |
| L-13 | Settings > Voice: change **Language**, then speak in that language | It is recognised in the chosen language |
| L-14 | Settings > Voice: **Test Voice**, then change **Speaking speed** and test again | A sample is spoken; the speed changes |
| L-15 | Set **Voice response** to Always, ask a question by voice | The answer is read aloud. With Mute it is not |

### M. Documents, warranties and expenses

| ID | What to do | What should happen |
|---|---|---|
| M-01 | Library > Documents | Every imported or photographed document is listed; categories filter the list; the search box finds by name |
| M-02 | Open a document | Type, expiry status and details (product, purchase date, warranty period, serial number where known) |
| M-03 | Tap **Open Document** on a PDF | The real pages are shown. Next/previous page works |
| M-04 | In the viewer, zoom in with + or by pinching, then drag | The page moves with your finger and stops at its edges |
| M-05 | In the viewer, type a word in "Search within document" | Jumps to the page containing it; the **Text** view highlights it |
| M-06 | Tap the bookmark icon, go back to Documents | The document can be found under the bookmarked filter |
| M-07 | Tap share in the viewer | The share sheet opens with the original file |
| M-08 | On a document with an expiry date tap **Set Reminder** | A reminder form pre-filled for a week before the expiry |
| M-09 | With a document expiring within about six weeks | Home shows it under items needing attention; tapping it opens the document |
| M-10 | **Delete Document** and confirm | It leaves the vault, and its memory and file are gone too |
| M-11 | Library > Receipts, after saving two or three receipts | **Expenses** shows this month's total, totals by shop and by month, and each receipt |
| M-12 | (Optional, takes days) Import a document whose expiry is 8 or more days away and keep **Expiring Documents** on | A notification at 9 AM, 7 days before expiry and again 1 day before. Tapping it opens the document |

### N. Settings

| ID | What to do | What should happen |
|---|---|---|
| N-01 | Settings > Appearance: switch between dark and light | The whole app changes at once and stays that way after restarting |
| N-02 | AI & Intelligence: change **AI Mode** (Fast / Smart / Battery Saver) | The choice is kept; the Settings summary shows it |
| N-03 | AI & Intelligence > Memory = **Automatic**. Photograph a page with clear text | It is saved without you pressing Save |
| N-04 | Memory = **Manual**. Take a photo | Nothing is saved until you press Save |
| N-05 | Notifications | Exactly two switches: **Reminders** and **Expiring Documents**. Each stays as you set it |
| N-06 | Deny the camera permission, then open Capture > Camera | A clear message that the camera is needed. No crash |
| N-07 | Privacy | Every line describes the real state (for example Cloud Backup shows "Not connected" until you connect Drive) |
| N-08 | About > Privacy Policy, Terms, Open Source Licenses | Each opens and is readable |
| N-09 | About > Feedback | A way to send feedback opens |
| N-10 | Storage, after saving photos and a PDF | Counts and sizes are non-zero and plausible. Camera photos are counted under Photos |
| N-11 | Storage > **Manage Storage** | The largest files are listed; one opens its memory |
| N-12 | Storage > **Clear Cache** | Confirms; your memories are untouched |
| N-13 | Diagnostics | Opens and shows timings. Nothing personal is shown |

### O. Google Drive backup and restore

Needs internet and a Google account the developer has added as a test user.

| ID | What to do | What should happen |
|---|---|---|
| O-01 | Settings > Backup & Sync > **Connect Google account**, choose your account, allow | The account shows as connected. Google's screen asks only for MindVault's own app data, not your Drive files |
| O-02 | Turn on **End-to-end encrypted backup** with a password. Try a password under 6 characters first | The short password is refused; a valid one is accepted |
| O-03 | Tap **Back up** | Progress is shown, then "Last backup" shows a time just now |
| O-04 | **Backup history** | The backup is listed with date and size |
| O-05 | Open drive.google.com in a browser | No MindVault file is visible among your files (it is in a hidden app folder) |
| O-06 | Storage > Delete Data (delete everything), then Backup & Sync > **Restore from backup**, enter the password | Everything returns: memories with their original dates, photos, documents, reminders |
| O-07 | Restore with a wrong password | Refused with a clear message; nothing is changed |
| O-08 | Set up backup with a **64-digit encryption key** instead of a password | The key is shown and can be copied; restore works with that key |
| O-09 | Change the backup frequency to Daily, and toggle **Back up using cellular** | Both are kept after leaving and returning |
| O-10 | **Disconnect account**, confirm | Shows "Not connected". Your memories on the phone are untouched |
| O-11 | On a second phone (or after reinstalling): Welcome > **Restore Backup** | After signing in and entering the password, the vault is restored and the app continues to Home |
| O-12 | Start a backup, then turn on aeroplane mode | It fails with a clear message. No crash; the next backup works |
| O-13 | After restoring, check a reminder that was due in the future | Its notification still arrives |

### P. Your data: export and delete

| ID | What to do | What should happen |
|---|---|---|
| P-01 | Storage > **Export Data** | "Export saved to Downloads › MindVault." |
| P-02 | Open the phone's Files app > Downloads > MindVault | A `mindvault-export-….json` file is there and contains your memories' text |
| P-03 | Privacy > Manage Data: delete one category | Only that category is removed; counts update |
| P-04 | Manage Data > **Rebuild search index** | Reports how many memories were re-read. Photos and PDFs are still attached afterwards |
| P-05 | Storage > **Delete Data**, cancel at the confirmation | Nothing is deleted |
| P-06 | Storage > **Delete Data**, confirm | Home, Library, Documents, Reminders and Activity are all empty. Settings are kept. Reminders that were pending never notify |
| P-07 | After P-06 tap Done and press Back | Returns through Settings to Home normally (no duplicate Settings screen) |

### Q. Offline, interruptions and robustness

| ID | What to do | What should happen |
|---|---|---|
| Q-01 | Aeroplane mode on: save a note, take a document photo, search, ask a question, create a reminder | All work |
| Q-02 | While a photo is being processed, press Home, then return | Processing finishes or the memory is there; no crash |
| Q-03 | Rotate the phone on several screens (if rotation is on) | Nothing is lost; no crash |
| Q-04 | Take a phone call or switch apps while typing a note, then return | Your text is still there |
| Q-05 | Force-stop the app, reopen | Opens on Home with everything intact |
| Q-06 | Save 30 or more memories, several with photos. Scroll Home, Library and Search | Smooth scrolling; thumbnails load |
| Q-07 | Set the phone's font size to the largest, and open the main screens | Text is readable, nothing important is cut off or overlapping |
| Q-08 | Turn on TalkBack and move through Home and a memory | Buttons are announced with sensible names |
| Q-09 | Use the app for 15 minutes with the camera and voice | No unusual heat or battery drain; no slowdown |
| Q-10 | Install a newer build over this one (when one is provided) | All data is still there; pending reminders still fire |

---

## 4. How to report a problem

Copy this for each problem you find.

```
Test ID:            (for example J-04, or "none" if you found it another way)
Phone and Android:  (for example Samsung Galaxy S21 FE, Android 16)
App version:        0.1.0

What I did:
1.
2.
3.

What I expected:

What happened instead:

Does it happen every time?   Yes / No / Only once
Screenshot or screen recording attached?   Yes / No
```

Tips for a useful report:

- One problem per report.
- Write the exact words of any error message.
- If the app closed by itself, say what you tapped last.
- Wrong wording, confusing screens and anything that felt slow are worth reporting too — mark them as "suggestion".

Please do not include real personal documents in screenshots. Use test data.

---

## 5. Sign-off

| Tester | Phone / Android version | Sections tested | Passed | Failed | Blocked | Date |
|---|---|---|---|---|---|---|
| | | | | | | |
| | | | | | | |
| | | | | | | |

Test counts by section, for reference:

| Section | Tests |
|---|---|
| A. First launch | 5 |
| B. Home and navigation | 6 |
| C. Text notes | 7 |
| D. Camera and scanning | 13 |
| E. Images, PDFs, links | 6 |
| F. Sharing in | 6 |
| G. Memories | 9 |
| H. Search | 9 |
| I. Ask | 7 |
| J. Reminders | 16 |
| K. Calendar | 4 |
| L. Voice | 15 |
| M. Documents and expenses | 12 |
| N. Settings | 13 |
| O. Backup and restore | 13 |
| P. Export and delete | 7 |
| Q. Robustness | 10 |
| **Total** | **158** |
