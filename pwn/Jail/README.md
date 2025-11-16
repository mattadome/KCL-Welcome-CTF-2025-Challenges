# Jail
---
Category: Pwn
Points: 200
Author: Matt
Flag: `kcl{how_d1d_u_pr1s0n_br34k??}`

Description: It seems like if you connect to the instance, you are trapped in a (metaphorical) jail! Certainly there is a way to break out...
NOTE: SOURCE FILE PROVIDED


# Solution:
---
1. Following steps to get the flag:
```python
h=help
h(flg)
```
2. Note that you can only use 6 or less characters to execute arguments. This means 'print' cannot be reassigned.
3. The variable "flg" instead of "flag" should give a hint
4. The command `h=help` also fits into 6 characters just nicely, and so does `h(flg)`