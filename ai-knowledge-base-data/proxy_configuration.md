# Proxy Configuration Guide

## Automatic Configuration (Recommended)
Most corporate networks use WPAD (Web Proxy Auto-Discovery).
- Settings > Network & Internet > Proxy.
- Toggle "Automatically detect settings" to **ON**.
- Toggle "Use setup script" to **OFF** (unless specified).

## Manual Configuration
Only use if instructed by Network Team.
- Server: `proxy.internal.corp`
- Port: `8080`
- Exceptions: `*.local; localhost; 127.0.0.1; *.company.com`

## Troubleshooting "Unable to connect to proxy server"
- Check if you are on VPN. Some proxies only work when on VPN.
- Uncheck "Use a proxy server" in settings to test direct connection (if allowed).
- Check Browser settings (Chrome uses System Proxy, Firefox has its own settings).
