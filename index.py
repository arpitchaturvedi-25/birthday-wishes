import sys
import os

# Add root directory to sys.path so app can be imported
sys.path.append(os.path.abspath(os.path.join(os.path.dirname(__file__), '..')))

from app import app

# Expose app for Vercel serverless functions
handler = app
