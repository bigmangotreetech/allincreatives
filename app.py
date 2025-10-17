from flask import Flask, render_template, request, flash, redirect, url_for

app = Flask(__name__)
app.secret_key = 'your-secret-key-here-change-in-production'  # Required for flash messages

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/buildahome')
def buildahome():
    return render_template('buildahome.html')

@app.route('/adskisuno')
def adskisuno():
    return render_template('adskisuno.html')

@app.route('/contact', methods=['POST'])
def contact():
    # Collect form data
    name = request.form.get('name')
    email = request.form.get('email')
    subject = request.form.get('subject')
    message = request.form.get('message')
    
    # Print/log the collected data (you can save to database here)
    print("=" * 50)
    print("NEW CONTACT FORM SUBMISSION")
    print("=" * 50)
    print(f"Name: {name}")
    print(f"Email: {email}")
    print(f"Subject: {subject}")
    print(f"Message: {message}")
    print("=" * 50)
    
    # Here you could save to a database, send an email, etc.
    # Example: save_to_database(name, email, subject, message)
    # Example: send_email_notification(name, email, subject, message)
    
    # Flash success message
    flash('Thank you for your message! We will get back to you soon.', 'success')
    
    # Redirect back to the homepage
    return redirect(url_for('index') + '#contact')

if __name__ == '__main__':
    app.run(debug=True)

