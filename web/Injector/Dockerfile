# Use the official Python image from Docker Hub as a starting point
FROM python:3.9-slim

# Set the working directory inside the container. All following commands will run here.
WORKDIR /app

# Copy the requirements file from your computer into the container
COPY requirements.txt .

# Install the Python dependencies listed in requirements.txt inside the container
RUN pip install --no-cache-dir -r requirements.txt

# Copy the rest of your application's code (app.py) into the container
COPY app.py .

# Inform Docker that the container listens on port 5000 (Flask's default port)
EXPOSE 5000

# The command to run when the container starts
CMD ["python", "app.py"]
