#!/bin/bash

# Australia Trip Itinerary - Local Server Launcher
echo "🇦🇺 Starting Australia Trip Itinerary Web App..."
echo "============================================="

# Check if Python 3 is available
if command -v python3 &> /dev/null; then
    echo "✅ Python 3 found"
    echo "🚀 Starting server on http://localhost:8080"
    echo ""
    echo "📱 How to test:"
    echo "  • Desktop: Open http://localhost:8080 in your browser"
    echo "  • Mobile: Use your phone's browser to access the same URL"
    echo "  • Swipe: Try swiping cards in all directions ←→↑↓"
    echo "  • Keyboard: Use arrow keys to navigate"
    echo "  • Share: Test the WhatsApp sharing feature"
    echo ""
    echo "🛑 Press Ctrl+C to stop the server"
    echo "============================================="
    echo ""
    
    # Start the server
    python3 -m http.server 8080
else
    echo "❌ Python 3 not found. Please install Python 3 to run the server."
    echo "Alternative: Open index.html directly in your browser"
fi