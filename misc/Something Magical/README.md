# Something Magical
---
Category: Misc
Points: 300
Author: Matt
Flag: `kcl{m0rs3_c0d3}`

Description: We received this file, but it can't be opened in anything! Can you find out how to get the flag?

SRC: chall

# Solution:
---
1. You need to add back the WAV [magic bytes](https://en.wikipedia.org/wiki/List_of_file_signatures) in a hex editor: `52 49 46 46` to the start of the file
2. You must decode the morsecode somewhere from the fixed file