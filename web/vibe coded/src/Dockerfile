# Simple static site container
FROM nginx:alpine

# Replace the default server config with a minimal one tailored for a single-page app
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Copy static assets
COPY index.html /usr/share/nginx/html/index.html
COPY styles.css /usr/share/nginx/html/styles.css
COPY app.js /usr/share/nginx/html/app.js

# Expose port 80 (default for nginx)
EXPOSE 80

# nginx base image provides the default CMD
