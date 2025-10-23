#!/bin/bash

echo "Starting Personal Finance Application..."
echo

echo "Starting Backend Server (Java Spring Boot)..."
gnome-terminal -- bash -c "mvn spring-boot:run; exec bash" &

echo "Waiting for backend to start..."
sleep 10

echo "Starting Frontend Server (Node.js)..."
gnome-terminal -- bash -c "node serve.js; exec bash" &

echo
echo "Application is starting up..."
echo "Backend will be available at: http://localhost:8080"
echo "Frontend will be available at: http://localhost:3000"
echo
echo "Press Ctrl+C to stop all servers"
