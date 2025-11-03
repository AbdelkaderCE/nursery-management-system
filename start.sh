#!/bin/bash

# Create MongoDB data directory if it doesn't exist
mkdir -p /home/runner/mongodb/data

# Start MongoDB in the background
mongod --dbpath /home/runner/mongodb/data --bind_ip 127.0.0.1 --port 27017 --logpath /home/runner/mongodb/mongod.log --fork --nojournal

# Wait for MongoDB to start
echo "Waiting for MongoDB to start..."
sleep 3

# Start the backend server
cd backend && node server.js
