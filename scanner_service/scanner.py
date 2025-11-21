from functools import wraps
from flask import Flask, request, jsonify
from flask_limiter import Limiter
from flask_limiter.util import get_remote_address
import nmap
import os
import logging
import ipaddress
from datetime import datetime

app = Flask(__name__)

logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s',
    handlers=[
        logging.FileHandler('scanner_service/scan_audit.log'),
        logging.StreamHandler()
    ]
)
logger = logging.getLogger(__name__)

limiter = Limiter(
    app=app,
    key_func=get_remote_address,
    default_limits=["10 per hour", "2 per minute"],
    storage_uri="memory://"
)

API_KEY = os.getenv("API_KEY")

ALLOWED_NETWORKS = os.getenv("ALLOWED_NETWORKS", "").split(",")

def require_api_key(f):
    @wraps(f)
    def wrapper(*args, **kwargs):
        key = request.headers.get("X-API-KEY")
        if key != API_KEY:
            logger.warning(f"Unauthorized access attempt from {request.remote_addr}")
            return jsonify({"error": "Unauthorized"}), 401
        return f(*args, **kwargs)
    return wrapper

def validate_target(target):
    """Validate that the target IP/network is in the allowed list"""
    if not ALLOWED_NETWORKS or ALLOWED_NETWORKS == ['']:
        logger.error("No ALLOWED_NETWORKS configured. Scan rejected for safety.")
        return False
    
    try:
        target_ip = ipaddress.ip_address(target)
        
        for allowed_network in ALLOWED_NETWORKS:
            allowed_network = allowed_network.strip()
            if not allowed_network:
                continue
            try:
                network = ipaddress.ip_network(allowed_network, strict=False)
                if target_ip in network:
                    return True
            except ValueError:
                logger.error(f"Invalid network in ALLOWED_NETWORKS: {allowed_network}")
                continue
        
        logger.warning(f"Target {target} not in allowed networks")
        return False
    
    except ValueError:
        logger.error(f"Invalid IP address format: {target}")
        return False

@app.route('/scan', methods=['POST'])
@require_api_key
@limiter.limit("5 per hour")
def scan():
    start_time = datetime.now()
    
    if not request.json or 'target' not in request.json:
        logger.warning(f"Invalid request from {request.remote_addr}: missing target")
        return jsonify({"error": "Missing 'target' in request body"}), 400
    
    target = request.json.get("target")
    
    logger.info(f"Scan request received - Target: {target}, Source: {request.remote_addr}")
    
    if not validate_target(target):
        logger.warning(f"Scan rejected - Target {target} not in allowed networks - Source: {request.remote_addr}")
        return jsonify({
            "error": "Target not authorized for scanning",
            "message": "Only whitelisted IPs/networks can be scanned"
        }), 403
    
    try:
        nm = nmap.PortScanner()
        logger.info(f"Starting scan on {target}")
        nm.scan(target, arguments="-sV")
        
        scan_duration = (datetime.now() - start_time).total_seconds()
        logger.info(f"Scan completed for {target} in {scan_duration}s - Source: {request.remote_addr}")
        
        return jsonify({
            "target": target,
            "scan_time": scan_duration,
            "results": nm[target] if target in nm.all_hosts() else {}
        })
    
    except Exception as e:
        logger.error(f"Scan failed for {target}: {str(e)} - Source: {request.remote_addr}")
        return jsonify({"error": "Scan failed", "message": str(e)}), 500

@app.route('/health', methods=['GET'])
def health():
    return jsonify({"status": "online", "service": "Kioni Scanner"}), 200
    
if __name__ == "__main__":
    if not API_KEY:
        logger.error("API_KEY not set. Service cannot start.")
        exit(1)
    
    logger.info("Starting Kioni Scanner Service on 127.0.0.1:6000 (internal only)")
    app.run(host='127.0.0.1', port=6000, debug=False)
