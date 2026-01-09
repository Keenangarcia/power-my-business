# Power My Business - Deployment Guide

## 🚀 Deployment Status

**Status**: ✅ **DEPLOYED AND RUNNING**

Your Power My Business website has been successfully built and deployed in production mode.

## 🌐 Access Information

**Production URL**: https://3000-il2r5mk1wrv4ufmeeykv5-31c81d14.us2.manus.computer

**Server Status**: Running on port 3000  
**Environment**: Production  
**Process ID**: Check with `pgrep -f "node dist/index.js"`

## 📁 Deployment Structure

```
power-my-business/
├── dist/                          # Production build output
│   ├── index.js                   # Compiled server code
│   └── public/                    # Static assets
│       ├── index.html             # Main HTML file (368 KB)
│       └── assets/                # CSS and JS bundles
│           ├── index-*.css        # Styles (129 KB)
│           └── index-*.js         # JavaScript (476 KB)
├── production.log                 # Server logs
├── start-production.sh            # Startup script
└── stop-production.sh             # Stop script
```

## 🔧 Server Management

### Starting the Server

**Option 1: Using the startup script (Recommended)**
```bash
cd /home/ubuntu/power-my-business
./start-production.sh
```

**Option 2: Manual start**
```bash
cd /home/ubuntu/power-my-business
NODE_ENV=production nohup node dist/index.js > production.log 2>&1 &
```

### Stopping the Server

```bash
cd /home/ubuntu/power-my-business
./stop-production.sh
```

### Checking Server Status

```bash
# Check if server is running
pgrep -f "node dist/index.js"

# View server logs
tail -f /home/ubuntu/power-my-business/production.log

# Check server response
curl http://localhost:3000
```

## 🔄 Updating the Deployment

When you make changes to your code, follow these steps:

### 1. Make your changes
Edit files in the `client/src/` or `server/` directories

### 2. Rebuild the project
```bash
cd /home/ubuntu/power-my-business
pnpm build
```

### 3. Restart the server
```bash
./stop-production.sh
./start-production.sh
```

### Complete update command sequence:
```bash
cd /home/ubuntu/power-my-business && \
pnpm build && \
pkill -f "node dist/index.js" && \
sleep 2 && \
NODE_ENV=production nohup node dist/index.js > production.log 2>&1 &
```

## 📊 Production Build Details

**Build completed**: January 9, 2026

**Build output**:
- HTML: 368.05 KB (gzipped: 105.68 KB)
- CSS: 129.59 KB (gzipped: 19.87 KB)
- JavaScript: 476.18 KB (gzipped: 143.60 KB)
- Server: 788 bytes

**Total modules transformed**: 1,742

## 🔐 Environment Configuration

The production server uses the following environment variables:

- `NODE_ENV=production` - Enables production optimizations
- `PORT=3000` - Server port (default)

## 📝 Server Configuration

The Express.js server is configured to:
- Serve static files from `dist/public/`
- Handle client-side routing (SPA mode)
- Serve `index.html` for all routes
- Run on port 3000 (configurable via PORT env variable)

## 🔍 Monitoring & Logs

### View real-time logs
```bash
tail -f /home/ubuntu/power-my-business/production.log
```

### Check last 50 log lines
```bash
tail -n 50 /home/ubuntu/power-my-business/production.log
```

### Check server process
```bash
ps aux | grep "node dist/index.js"
```

## ⚠️ Important Notes

### Sandbox Persistence
The deployment is running in a sandbox environment. The server will persist as long as:
- The sandbox session remains active
- The process is not manually stopped
- No system hibernation occurs

### Port Exposure
The public URL (https://3000-il2r5mk1wrv4ufmeeykv5-31c81d14.us2.manus.computer) is a proxied domain that routes to port 3000 in the sandbox. This URL will remain accessible as long as the sandbox is active.

### Production Considerations
For a truly permanent deployment outside of this sandbox environment, consider:
- Deploying to a cloud platform (Vercel, Netlify, AWS, DigitalOcean, etc.)
- Setting up a proper domain name
- Configuring SSL certificates
- Implementing proper process management (PM2, systemd)
- Setting up monitoring and alerting
- Configuring automated backups

## 🎯 Quick Reference

| Action | Command |
|--------|---------|
| Start server | `./start-production.sh` |
| Stop server | `./stop-production.sh` |
| View logs | `tail -f production.log` |
| Check status | `pgrep -f "node dist/index.js"` |
| Rebuild | `pnpm build` |
| Test locally | `curl http://localhost:3000` |

## 🔗 Related Files

- **Production server**: `/home/ubuntu/power-my-business/dist/index.js`
- **Server logs**: `/home/ubuntu/power-my-business/production.log`
- **Source code**: `/home/ubuntu/power-my-business/server/index.ts`
- **Build config**: `/home/ubuntu/power-my-business/vite.config.ts`

## 📞 Support

For questions about the deployment or to make changes, refer to:
- `PROJECT_SETUP.md` - Initial setup documentation
- `ideas.md` - Design philosophy and guidelines
- `package.json` - Available scripts and dependencies

---

**Deployment Date**: January 9, 2026  
**Deployment Status**: ✅ Active and Running  
**Public URL**: https://3000-il2r5mk1wrv4ufmeeykv5-31c81d14.us2.manus.computer
