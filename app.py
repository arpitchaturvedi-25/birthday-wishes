import os
import sqlite3
import shutil
from urllib.parse import quote, unquote
from flask import Flask, render_template, request, jsonify

app = Flask(__name__)

# Base DB path
_DEFAULT_DB = os.path.join(os.path.dirname(__file__), 'birthday_wishes.db')
if os.environ.get('VERCEL') or os.environ.get('AWS_LAMBDA_FUNCTION_NAME'):
    DB_FILE = '/tmp/birthday_wishes.db'
    if not os.path.exists(DB_FILE) and os.path.exists(_DEFAULT_DB):
        try:
            shutil.copyfile(_DEFAULT_DB, DB_FILE)
        except Exception:
            pass
else:
    DB_FILE = _DEFAULT_DB


def init_db():
    conn = sqlite3.connect(DB_FILE)
    cursor = conn.cursor()
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS wishes (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            message TEXT NOT NULL,
            avatar_emoji TEXT DEFAULT '🎉',
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
    ''')
    
    # Check if empty; if so, populate friendly sample wishes
    cursor.execute('SELECT COUNT(*) FROM wishes')
    if cursor.fetchone()[0] == 0:
        sample_wishes = [
            ("Akriti 🌟", "Wishing you a year filled with laughter, unforgettable memories, and boundless success! Happy Birthday! 🎂✨", "🎁"),
            ("Radha 🎈", "May your special day bring you as much joy as you bring to everyone around you!", "🥳"),
            ("Krishna 🚀", "Happy Birthday! Keep shining bright and reaching for the stars!", "🌟"),
            ("Indrajeet🍰", "Cheers to another trip around the sun! Hope your day is as sweet as cake!", "🎂")
        ]
        cursor.executemany(
            'INSERT INTO wishes (name, message, avatar_emoji) VALUES (?, ?, ?)',
            sample_wishes
        )
        conn.commit()
    conn.close()

init_db()

@app.route('/')
@app.route('/wish/<name>')
def index(name=None):
    recipient_name = name or request.args.get('name', 'Birthday Star ⭐')
    age = request.args.get('age', '25')
    custom_msg = request.args.get('msg', 'Wishing you a magnificent birthday filled with joy, magic, and sweet moments!')
    
    return render_template(
        'index.html',
        recipient_name=recipient_name,
        age=age,
        custom_msg=custom_msg
    )

@app.route('/api/wishes', methods=['GET'])
def get_wishes():
    conn = sqlite3.connect(DB_FILE)
    conn.row_factory = sqlite3.Row
    cursor = conn.cursor()
    cursor.execute('SELECT id, name, message, avatar_emoji, created_at FROM wishes ORDER BY id DESC')
    rows = cursor.fetchall()
    wishes = [dict(row) for row in rows]
    conn.close()
    return jsonify(wishes)

@app.route('/api/wishes', methods=['POST'])
def add_wish():
    data = request.get_json() or {}
    name = data.get('name', '').strip()
    message = data.get('message', '').strip()
    emoji = data.get('emoji', '🎉')

    if not name or not message:
        return jsonify({'error': 'Name and message are required'}), 400

    conn = sqlite3.connect(DB_FILE)
    cursor = conn.cursor()
    cursor.execute(
        'INSERT INTO wishes (name, message, avatar_emoji) VALUES (?, ?, ?)',
        (name, message, emoji)
    )
    conn.commit()
    wish_id = cursor.lastrowid
    
    cursor.execute('SELECT id, name, message, avatar_emoji, created_at FROM wishes WHERE id = ?', (wish_id,))
    row = cursor.fetchone()
    conn.close()

    new_wish = {
        'id': row[0],
        'name': row[1],
        'message': row[2],
        'avatar_emoji': row[3],
        'created_at': row[4]
    }
    return jsonify({'success': True, 'wish': new_wish}), 201

@app.route('/api/share_link', methods=['POST'])
def generate_share_link():
    data = request.get_json() or {}
    name = data.get('name', 'Friend')
    age = data.get('age', '25')
    msg = data.get('msg', 'Happy Birthday!')
    
    base_url = request.host_url.rstrip('/')
    share_url = f"{base_url}/?name={quote(name)}&age={quote(str(age))}&msg={quote(msg)}"
    return jsonify({'share_url': share_url})

if __name__ == '__main__':
    port = int(os.environ.get('PORT', 5000))
    print(f"Starting Birthday Wishes App on port {port}")
    app.run(host='0.0.0.0', port=port, debug=True)
