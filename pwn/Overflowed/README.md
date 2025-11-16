# Vibe Coded
---
Category: Pwn
Points: 200
Author: Matt
Flag: `kcl{buuuuuuuffffffffffer_overflowed}`

Description: Reggie is learning C, but has no clue what "memory safe" might mean. He doesn't feel like he's in danger when he codes. Surely the function he coded in can't be reached! (Binaries and source code have been provided. You can compile it yourself for testing!)


# Solution:
---
1. Overflow the buffer by 8 bytes and then set "vuln" to be "ReggieDaBest" to trigger the flag read.

# Deployment:
---
1. Use xinetd
2. Compile the challenge file with `gcc chall.c -o chall -fno-stack-protector`


TODO:
[ x ] Confirm txt flag works
[ ] Compile challenge for x86 Linux
[ ] Set up Infra for this challenge
