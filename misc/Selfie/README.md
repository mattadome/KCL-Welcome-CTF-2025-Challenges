# Selfie
---
Category: Misc
Points: 200
Author: Matt
Flag: `kcl{0mg!!_5t3g0!?!?_so_cool}`

Description: We found this cool picture of Reggie. Is there something else to this image?

# Solution
---
1. Check metadata
2. There is a comment: `ZmdydHV2cXI6eHB5e2d1dmZfdmZfYWJnX2d1cl9zeW50fQ==`
3. Use cyberchef to reverse it from base64 and rot13
4. Use steghide to extract the string using the password
5. Flag found
