#!/bin/bash

# Script to push to GitHub
# Usage: ./push-to-github.sh [your-personal-access-token]

echo "Pushing to GitHub repository..."
echo "Repository: https://github.com/RITWIK4959/Container-based-Service-Deployment.git"
echo ""

if [ -z "$1" ]; then
    echo "No token provided. Attempting push (will prompt for credentials)..."
    echo ""
    echo "If authentication fails, you can:"
    echo "1. Get a Personal Access Token from: https://github.com/settings/tokens"
    echo "2. Run: ./push-to-github.sh YOUR_TOKEN"
    echo ""
    git push -u origin main
else
    echo "Using provided token for authentication..."
    git push -u origin main <<EOF
RITWIK4959
$1
EOF
fi

echo ""
echo "If push was successful, check: https://github.com/RITWIK4959/Container-based-Service-Deployment"

