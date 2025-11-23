#!/usr/bin/env python3
"""Create admin user for KIONI platform"""
import sys
import os
sys.path.insert(0, os.path.dirname(__file__))

from database import init_db, create_user, get_user_by_email

# Initialize database
init_db()

# Admin credentials
ADMIN_EMAIL = "admin@kioni.local"
ADMIN_USERNAME = "admin"
ADMIN_PASSWORD = "Kioni@Admin2025"

# Check if admin already exists
existing_admin = get_user_by_email(ADMIN_EMAIL)
if existing_admin:
    print(f"✓ Admin user already exists: {existing_admin['username']}")
    sys.exit(0)

# Create admin user
admin_user = create_user(ADMIN_EMAIL, ADMIN_USERNAME, ADMIN_PASSWORD, is_admin=True)

if admin_user:
    print("=" * 60)
    print("✓ ADMIN ACCOUNT CREATED SUCCESSFULLY")
    print("=" * 60)
    print(f"Email:    {ADMIN_EMAIL}")
    print(f"Username: {ADMIN_USERNAME}")
    print(f"Password: {ADMIN_PASSWORD}")
    print(f"Role:     Administrator")
    print("=" * 60)
    print("Login at: http://localhost:5000/auth/login")
    print("=" * 60)
else:
    print("✗ Failed to create admin user")
    sys.exit(1)
