# Vibe Coded
---
Category: Web
Points: 200
Author: Matt
Flag: `kcl{d0nt_h4rdc0d3_s3cr3ts!}`
Description: Reggie wants to show you his new website! Despite not knowing how to code at all, he managed to make a very impressive mock up of his social media website.


# Solution:
---
Either check the Web Request via Burp to see the API key being sent OR
Ctrl + F the source code to find the Key encoded in B64

Decode the key to get the flag


# Deployment:
---
1. Copy all files from src directory to a VM with Docker installed
2. cd to the diretory
3. Run the following commands to get it set up:
```
docker build -t vibe-coded .
docker run --rm -p 1234:80 vibe-coded
```
4. Note: Port can be replaced and set up day of the CTF
