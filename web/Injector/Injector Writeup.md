
This is a login page that is vulnerable to an SQL Injection hence the name injector.


<img width="502" height="311" alt="Pasted image 20250917195936" src="https://github.com/user-attachments/assets/fcf26598-b339-474f-95bd-320571055c96" />


Inputting a payload such as `' OR 1=1 --` will do the trick, and anything for the password

<img width="446" height="303" alt="Pasted image 20250917200106" src="https://github.com/user-attachments/assets/25dca209-133a-46d0-8355-621b39a4c0a9" />


<img width="642" height="189" alt="Pasted image 20250917200746" src="https://github.com/user-attachments/assets/3959d8f1-3a0a-4056-88d0-169308826ce8" />


<img width="895" height="124" alt="Pasted image 20250917200246" src="https://github.com/user-attachments/assets/d8d87a70-281c-4ff8-a476-206609b91e12" />


The reason this works is due to the code above; it will take the username and replace it with the `{username}` field.

**After Injection (`username = "' OR 1=1 --"`, `password = "anything"`):**

```SQL
SELECT * FROM users WHERE username='' OR 1=1 --' AND password='anything'
```

**How the Database Sees It:**
- `username=''`: This checks for an empty username (likely false).
- `OR 1=1`: This is a condition that is **always true**.
- `--`: This is an SQL comment. Everything after it is ignored by the database.
- The `AND password='anything'` part is commented out and never executed.

Flag:

```
KCL{I_H8_Inj@ct!0nz}
```

