# License Activation Errors

## Office 365 "Unlicensed Product"
- Cause: Subscription expired or not assigned.
- Fix:
  1. Login to portal.office.com to verify license exists.
  2. Run SARA Tool (Support and Recovery Assistant).
  3. Sign out of Office apps and sign back in.

## Windows Activation Error 0xC004F074
- "Key Management Service (KMS) could not be contacted."
- Fix:
  1. Ensure you are connected to VPN or Office Network.
  2. Open CMD as Admin.
  3. Run `slmgr /ato`.

## Adobe Creative Cloud
- "Trial Expired" message for licensed users.
- Sign out of Creative Cloud Desktop App and sign back in with Enterprise ID (Company Email).
