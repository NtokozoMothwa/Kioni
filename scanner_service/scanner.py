from functools import wraps
from flask import Flask, request, jsonify
import nmap
import os

API_KEY = os.getenv("API_KEY")

def require_api_key(f):
    @wraps(f)
    def wrapper(*args, **kwargs):
        key = request.headers.get("X-API-KEY")
        if key != API_KEY:
            return jsonify({"error": "Unauthorized"}), 401
        return f(*args, **kwargs)
    return wrapper

app = Flask(__name__)

@app.route('/scan', methods=['POST'])
@require_api_key
def scan():
    target = request.json.get("target")
    nm = nmap.PortScanner()
    nm.scan(target, arguments="-sV")
    return jsonify(nm[target])
    
if __name__ == "__main__":
    app.run(port=6000)
