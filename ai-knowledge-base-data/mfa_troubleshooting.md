# MFA Troubleshooting Guide

## Authenticator App Issues
**Problem:** Not receiving push notifications.
**Fix:**
- Open the App. Check if "Battery Saver" is blocking background data.
- Pull down to refresh to check for code manually.
- Use the 6-digit TOTP code instead of push.

## Lost or New Phone
- If you have lost your phone, contact IT immediately to revoke MFA tokens.
- To set up a new phone:
  1. Go to [https://aka.ms/mfasetup](https://aka.ms/mfasetup)
  2. Log in (might need SMS backup if set up).
  3. Delete old device.
  4. Add new device and scan QR code.

## "Incorrect Code" Error
- Often due to time sync issues on the phone.
- Android: Settings > Date & Time > Automatic.
- iOS: Settings > General > Date & Time > Set Automatically.
