# SP-ZONE

A demonstration shopping app for Android, built with Expo SDK 58, React Native 0.88, Expo Router and
TypeScript. It runs in Expo Go and builds to a standalone APK. There is no backend: everything is
saved on the phone.

## What you need

- Node.js 22.13 or newer in the 22 line, 24.3 or newer in the 24 line, or 26 (`node -v` to check).
  Node 20, 23 and 25 do not work with this Expo version.
- VS Code
- For the APK only: a free account from https://expo.dev/signup

## 1. Run it in Expo Go

Unzip the project, open the `sp-zone` folder in VS Code, then open Terminal > New Terminal.

```bash
npm install
npx expo start
```

1. Install **Expo Go** from the Play Store.
2. Connect the phone and the computer to the same Wi-Fi.
3. In Expo Go, tap **Scan QR code** and scan the code in the terminal.

If the phone cannot connect, stop with Ctrl+C and run:

```bash
npx expo start --tunnel
```

If Expo Go says the project uses a different SDK version, install the Expo Go for **SDK 58** from
https://expo.dev/go. The Play Store version only supports the newest SDK, and SDK 59 is due in
early January 2027.

## 2. Build the APK

The build runs on Expo's servers, so you do not need Android Studio.

```bash
npm install --global eas-cli
eas login
eas init
eas build --platform android --profile preview
```

- `eas init` links the project to your account. Answer yes to create the project.
- When asked to generate a new Android Keystore, answer yes. Expo keeps it for later updates.
- If it asks to run `git init`, answer yes. If you do not have Git installed, skip it by setting
  this first, then run the build again:
  - PowerShell: `$env:EAS_NO_VCS=1`
  - macOS or Linux: `export EAS_NO_VCS=1`

## 3. Download and install it

When the build finishes, the terminal shows a link and a QR code.

1. Open the link on the Android phone, or scan the QR code with its camera.
2. Tap **Install** to download the APK, then open the file.
3. If Android asks, allow your browser to install unknown apps, go back and tap **Install**.

To get the APK on the computer instead, open the same link in a browser and choose **Install** or
**Download**, or use the terminal. The first command prints the build ID to use in the second:

```bash
eas build:list --platform android --limit 1
eas build:download --build-id BUILD_ID
```

With USB debugging on and Android platform tools installed, you can also run
`adb install path/to/sp-zone.apk`.

The installed app does not need Expo Go, a computer or an internet connection.

## Releasing an update

Raise `version` and `android.versionCode` in `app.json`, then build again. Installing the new APK
over the old one keeps the saved cart, wishlist and orders. The `production` profile makes an AAB
for the Play Store.

## Where things are

```
src/app            Screens. The file name is the route (Expo Router)
src/navigation     Tab bar and cart navigation
src/components     ui, product, home, cart, orders, address, profile, layout
src/data           products, categories, reviews, coupons, image list
src/store          Saved state: cart, wishlist, orders, user, activity, settings, notifications
src/hooks          Shop actions, recommendations, order updates, motion
src/utils          Prices, search, order tracking, validation, storage
src/theme          Colours, type, spacing
src/types          Shared types
assets             Photos, banners, fonts, launcher icon, splash
```

- **Change a product:** edit `src/data/products.ts`.
- **Change a photo:** replace the WebP file in `assets/products` and keep its name.
- **Change colours or type:** edit `src/theme/tokens.ts`.
- **Delivery fees and limits:** `src/utils/pricing.ts`. **Coupons:** `src/data/coupons.ts`.

## Good to know

- **Demo data.** The 30 products, brands, prices, ratings and reviews are made up.
- **Payments are simulated.** The app never asks for card, bank or UPI details.
- **Order tracking runs on a timer.** Orders reach "Delivered" in about ten minutes so you can see
  every status. Turn off Settings > Fast demo tracking for a pace of about three days.
- **Notifications are inside the app.** They are not Android push notifications, which need a server.
- **Stock does not go down** after an order, because there is no shared inventory.
- **One local profile, no password.** Logging out keeps the data on the phone.

## Useful commands

```bash
npm run typecheck   # TypeScript check
npm run doctor      # Expo project check
npx expo start -c   # start with a cleared cache if something looks stale
```
