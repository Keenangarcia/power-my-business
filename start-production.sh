#!/bin/bash
# Power My Business - Production Startup Script

cd /home/ubuntu/power-my-business

# Check if server is already running
if pgrep -f "node dist/index.js" > /dev/null; then
    echo "Server is already running!"
    echo "Process ID: $(pgrep -f 'node dist/index.js')"
    exit 0
fi

# Start the production server
echo "Starting Power My Business production server..."
NODE_ENV=production nohup node dist/index.js > production.log 2>&1 &

sleep 2

# Check if started successfully
if pgrep -f "node dist/index.js" > /dev/null; then
    echo "✅ Server started successfully!"
    echo "Process ID: $(pgrep -f 'node dist/index.js')"
    echo "Log file: /home/ubuntu/power-my-business/production.log"
    echo "Access URL: https://3000-il2r5mk1wrv4ufmeeykv5-31c81d14.us2.manus.computer"
else
    echo "❌ Failed to start server. Check production.log for errors."
    exit 1
fi
