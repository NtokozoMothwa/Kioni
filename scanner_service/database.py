import sqlite3
import os
from datetime import datetime
import json

DB_PATH = os.path.join(os.path.dirname(__file__), "kioni_scans.db")

def init_db():
    """Initialize database with scans table"""
    conn = sqlite3.connect(DB_PATH)
    cursor = conn.cursor()
    
    cursor.execute("""
        CREATE TABLE IF NOT EXISTS scans (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            title TEXT NOT NULL UNIQUE,
            target TEXT NOT NULL,
            risk_score INTEGER NOT NULL,
            status TEXT NOT NULL,
            open_ports INTEGER DEFAULT 0,
            vulnerabilities TEXT,
            timestamp TEXT NOT NULL,
            created_at TEXT NOT NULL,
            updated_at TEXT NOT NULL
        )
    """)
    
    cursor.execute("""
        CREATE TABLE IF NOT EXISTS scan_results (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            scan_id INTEGER NOT NULL,
            port INTEGER,
            service TEXT,
            state TEXT,
            FOREIGN KEY (scan_id) REFERENCES scans (id) ON DELETE CASCADE
        )
    """)
    
    conn.commit()
    conn.close()

def get_all_scans():
    """Retrieve all scans"""
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    cursor = conn.cursor()
    
    cursor.execute("SELECT * FROM scans ORDER BY created_at DESC")
    scans = [dict(row) for row in cursor.fetchall()]
    
    conn.close()
    return scans

def get_scan(scan_id):
    """Retrieve a single scan by ID"""
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    cursor = conn.cursor()
    
    cursor.execute("SELECT * FROM scans WHERE id = ?", (scan_id,))
    scan = cursor.fetchone()
    
    if scan:
        # Get scan results
        cursor.execute("SELECT * FROM scan_results WHERE scan_id = ?", (scan_id,))
        results = [dict(row) for row in cursor.fetchall()]
        scan = dict(scan)
        scan['results'] = results
    
    conn.close()
    return scan

def create_scan(title, target, risk_score, status, open_ports=0, vulnerabilities=None):
    """Create a new scan record"""
    conn = sqlite3.connect(DB_PATH)
    cursor = conn.cursor()
    
    now = datetime.now().isoformat()
    
    try:
        cursor.execute("""
            INSERT INTO scans (title, target, risk_score, status, open_ports, vulnerabilities, timestamp, created_at, updated_at)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
        """, (title, target, risk_score, status, open_ports, json.dumps(vulnerabilities or []), now, now, now))
        
        conn.commit()
        scan_id = cursor.lastrowid
        conn.close()
        
        return get_scan(scan_id)
    except sqlite3.IntegrityError:
        conn.close()
        return None

def update_scan(scan_id, **kwargs):
    """Update a scan record"""
    conn = sqlite3.connect(DB_PATH)
    cursor = conn.cursor()
    
    allowed_fields = ['title', 'target', 'risk_score', 'status', 'open_ports', 'vulnerabilities']
    fields = {k: v for k, v in kwargs.items() if k in allowed_fields}
    
    if not fields:
        conn.close()
        return get_scan(scan_id)
    
    fields['updated_at'] = datetime.now().isoformat()
    
    set_clause = ", ".join([f"{k} = ?" for k in fields.keys()])
    values = list(fields.values()) + [scan_id]
    
    cursor.execute(f"UPDATE scans SET {set_clause} WHERE id = ?", values)
    conn.commit()
    conn.close()
    
    return get_scan(scan_id)

def delete_scan(scan_id):
    """Delete a scan record"""
    conn = sqlite3.connect(DB_PATH)
    cursor = conn.cursor()
    
    cursor.execute("DELETE FROM scans WHERE id = ?", (scan_id,))
    conn.commit()
    conn.close()
    
    return True

def add_scan_result(scan_id, port, service, state):
    """Add a scan result (port/service)"""
    conn = sqlite3.connect(DB_PATH)
    cursor = conn.cursor()
    
    cursor.execute("""
        INSERT INTO scan_results (scan_id, port, service, state)
        VALUES (?, ?, ?, ?)
    """, (scan_id, port, service, state))
    
    conn.commit()
    conn.close()

# Initialize database on import
init_db()
