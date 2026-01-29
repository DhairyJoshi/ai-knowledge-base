# Case Study: VPN Connection Issue - Resolved

**Ticket ID:** 99281
**User:** Sarah Jones (Finance)
**Issue:** Unable to connect to VPN from home. Error 809.

## Troubleshooting Timeline

### Day 1 - Initial Triage
- Verified internet connection: OK (User can browse web).
- Verified credentials: OK (User can log into Portal).
- Reinstalled VPN Packet: No change.
- Result: Issue escalated to Level 2.

### Day 2 - Deep Dive
- Checked Router: User is using an ISP-provided modem/router combo.
- Discovery: ISP router firewall was blocking IPsec passthrough.
- Action: Guided user to login to router admin page (192.168.0.1).
- Change: Enabled "IPsec Passthrough" and "L2TP Passthrough" in NAT settings.

### Verification
- User attempted connection immediately after router reboot.
- Connection Successful.
- Latency: 45ms (Good).

## Lessons Learned
- Always ask remote users about their home router model if Error 809 persists.
- Some new ISP firmware updates disable Passthrough by default.
