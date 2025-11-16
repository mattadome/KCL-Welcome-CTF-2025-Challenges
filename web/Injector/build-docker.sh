#!/bin/bash
# Build the Docker image and tag it with the name 'web-challenge'
docker build -t web-challenge .
# Run the container, mapping your computer's port 5000 to the container's port 5000
docker run -d -p 5000:5000 --name web-challenge-instance web-challenge
echo "Challenge is running! Access it at http://localhost:5000"
