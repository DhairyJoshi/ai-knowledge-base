# Linux Login Troubleshooting

## SSH Connection Refused
- Check if `sshd` is running: `sudo systemctl status ssh`
- Check firewall (`ufw`): `sudo ufw status`
- Verify Port 22 is open.

## Permission Denied (publickey)
- **Client Side**:
  - Ensure private key permissions are 600: `chmod 600 ~/.ssh/id_rsa`
  - Add key to agent: `ssh-add ~/.ssh/id_rsa`
- **Server Side**:
  - Check `~/.ssh/authorized_keys` permissions (600) and ownership.
  - Check `~/.ssh` permissions (700).
  - Verify `PubkeyAuthentication yes` in `/etc/ssh/sshd_config`.

## "Account Locked" or Login Loop (GUI)
- Disk full? Check `df -h`. If `/home` is 100%, user cannot create Xauthority file.
- .Xauthority ownership issue. Run: `chown user:user /home/user/.Xauthority`
- PAM lockout. Check `/var/log/auth.log` for details.
