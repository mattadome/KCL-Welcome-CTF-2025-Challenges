We are given the flag.txt file which appears to be encoded so fire up burp suite:

<img width="1215" height="622" alt="Pasted image 20250917193807" src="https://github.com/user-attachments/assets/57757583-e8ce-4aa3-b393-ab3e1984d356" />


go to the decoder tab:

<img width="675" height="29" alt="Pasted image 20250917193852" src="https://github.com/user-attachments/assets/23604f42-1be7-470f-9925-9738fa1293ed" />


then paste the text into the section and then decode as URL

<img width="1594" height="294" alt="Pasted image 20250917194006" src="https://github.com/user-attachments/assets/bbe92aa3-de99-4025-8b1a-65b365742acf" />


now it is decoded into base64 so decode it to plaintext via base64 decoding:


<img width="1595" height="443" alt="Pasted image 20250917194124" src="https://github.com/user-attachments/assets/9bb44b6d-c75d-431a-b18b-de558953d478" />



- The flag is encoded into base64 and then to URL 
- Encoding: Plain Text -> Base64 -> URL  

-  So we have to decode it as URL and then decode it again from base64
- Decoding: URL -> Base64 -> Plain Text


Flag:

```
KCL{Double_Enc0d!ng}
```

