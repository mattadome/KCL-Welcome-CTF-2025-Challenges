
Writeup:

Hint: The name of the file is the mode to use in Hashcat when cracking the ticket


Download the 13100.txt and input the command:

```
hashcat -m 13100 13100.txt /usr/share/wordlists/rockyou.txt
```

Flags:

- `-m 13100` determines the hash that hashcat is trying to crack --help will list the different types of hashes
- `13100.txt` is the file name
- `/usr/share/wordlists/rockyou.txt` is the path to the wordlist


<img width="923" height="52" alt="Pasted image 20250917192312" src="https://github.com/user-attachments/assets/82dd887c-3233-4302-b5ef-921f13ce0bb7" />


We are cracking a `Kerberos 5 TGS-REP etype 23` hash which is used in the network authentication protocol used in Windows Active Directory domains.


- can download Hashcat from terminal 

- can download rockyou.txt from the web


The password is database!


Flag:

```
KCL{database!}
```

