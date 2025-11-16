from flask import Flask, request, render_template_string, session, redirect
import sqlite3

app = Flask(__name__)
app.secret_key = "supersecretkey"
FLAG = "KCL{I_H8_Inj@ct!0nz}"

# Initialize DB
def init_db():
    conn = sqlite3.connect(':memory:')
    c = conn.cursor()
    c.execute('CREATE TABLE users (id INTEGER, username TEXT, password TEXT)')
    c.execute('INSERT INTO users VALUES (1, "admin", "not_the_real_password_123")')
    c.execute('INSERT INTO users VALUES (2, "user", "password")')
    conn.commit()
    return conn

def get_db():
    if not hasattr(app, 'db'):
        app.db = init_db()
    return app.db

# Simple login page HTML
LOGIN_TEMPLATE = '''
<form method="POST">
    <h2>Admin Login</h2>
    <input type="text" name="username" placeholder="Username" required><br>
    <input type="password" name="password" placeholder="Password" required><br>
    <input type="submit" value="Login">
    <p style="color: red;">{{ error }}</p>
</form>
'''

@app.route('/', methods=['GET', 'POST'])
def login():
    error = None
    if request.method == 'POST':
        username = request.form['username']
        password = request.form['password']
        conn = get_db()
        c = conn.cursor()

        # VULNERABLE SQL QUERY
        query = f"SELECT * FROM users WHERE username='{username}' AND password='{password}'"
        c.execute(query)
        user = c.fetchone()

        if user:
            session['user'] = user[1]
            if user[1] == 'admin':
                return f"Welcome, admin! Here is your flag: {FLAG}"
            return f"Welcome, {user[1]}! You are not admin."
        else:
            error = "Invalid credentials!"

    return render_template_string(LOGIN_TEMPLATE, error=error)

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000)