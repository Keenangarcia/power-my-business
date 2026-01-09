#!/bin/bash
# Power My Business - Production Stop Script

echo "Stopping Power My Business production server..."

if pgrep -f "node dist/index.js" > /dev/null; then
    pkill -f "node dist/index.js"
    sleep 1
    
    if pgrep -f "node dist/index.js" > /dev/null; then
        echo "❌ Failed to stop server. Trying force kill..."
        pkill -9 -f "node dist/index.js"
    fi
    
    echo "✅ Server stopped successfully!"
else
    echo "Server is not running."
fi
