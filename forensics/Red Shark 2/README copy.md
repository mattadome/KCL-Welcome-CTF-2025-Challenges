# Vibe Coded
---
Category: Forensics
Points: 200
Author: Muzamil
Flag: `KingsCTF{0203948845759220101}`

Description: Reggie has decided to be more careful when transmitting data. He has now started using encryption when sending his messages! (Note: the flag format for this challenge is `KingsCTF{...}`)


# Solution:
---
1. Open in Wireshark
2. Export the TLS key that was leaked
3. Set TLS key inside Wireshark Preferences
4. Follow TLS stream

# Deployment:
---
1. Download the dist file.
