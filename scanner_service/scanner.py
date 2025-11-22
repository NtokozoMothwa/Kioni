#!/usr/bin/env python3
import os
import logging
import ipaddress
from datetime import datetime
from functools import wraps
from flask import Flask, request, jsonify
from flask_limiter import Limiter
from flask_limiter.util import get_remote_address
import nmap

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s',
    handlers=[
        logging.FileHandler('scanner_service/scanner.log'),
        logging.StreamHandler()
    ]
)
logger = logging.getLogger(__name__)

# Audit logging for security events
audit_logger = logging.getLogger('audit')
audit_handler = logging.FileHandler('scanner_service/scan_audit.log')
audit_handler.setFormatter(logging.Formatter('%(asctime)s - %(levelname)s - %(message)s'))
audit_logger.addHandler(audit_handler)
audit_logger.setLevel(logging.INFO)

# Initialize Flask app
app = Flask(__name__)

# Rate limiting
limiter = Limiter(
    app=app,
    key_func=get_remote_address,
    default_limits=["10 per hour", "2 per minute"],
    storage_uri="memory://"
)

# Security Configuration
API_KEY = os.environ.get('API_KEY')
ALLOWED_NETWORKS_STR = os.environ.get('ALLOWED_NETWORKS', '')

# Parse allowed networks
ALLOWED_NETWORKS = []
if ALLOWED_NETWORKS_STR:
    try:
        for network_str in ALLOWED_NETWORKS_STR.split(','):
            network_str = network_str.strip()
            if network_str:
                ALLOWED_NETWORKS.append(ipaddress.ip_network(network_str, strict=False))
        logger.info(f"Initialized with {len(ALLOWED_NETWORKS)} allowed networks")
    except ValueError as e:
        logger.error(f"Invalid ALLOWED_NETWORKS format: {e}")


def require_api_key(f):
    """Decorator to validate API key in request header"""
    @wraps(f)
    def decorated_function(*args, **kwargs):
        api_key = request.headers.get('X-API-KEY')
        
        # Log all requests
        logger.info(f"Request from {request.remote_addr}: {request.method} {request.path}")
        
        # Validate API key
        if not api_key:
            audit_logger.warning(f"UNAUTHORIZED: No API key provided from {request.remote_addr}")
            return jsonify({"error": "Missing X-API-KEY header"}), 401
        
        if api_key != API_KEY:
            audit_logger.warning(f"UNAUTHORIZED: Invalid API key from {request.remote_addr}")
            return jsonify({"error": "Invalid API key"}), 401
        
        return f(*args, **kwargs)
    return decorated_function


def is_target_allowed(target):
    """Check if target is in allowed networks"""
    if not ALLOWED_NETWORKS:
        # If no networks configured, allow all (for development)
        logger.warning("No ALLOWED_NETWORKS configured - allowing all targets")
        return True
    
    try:
        target_ip = ipaddress.ip_address(target)
        for network in ALLOWED_NETWORKS:
            if target_ip in network:
                return True
        return False
    except ValueError:
        # Not a valid IP, might be a hostname - log and reject for security
        logger.warning(f"Invalid IP target format: {target}")
        return False


@app.route('/health', methods=['GET'])
def health():
    """Health check endpoint (no auth required)"""
    return jsonify({
        "status": "healthy",
        "service": "KIONI Scanner Service",
        "timestamp": datetime.utcnow().isoformat()
    }), 200


@app.route('/scan/quick', methods=['POST'])
@limiter.limit("2 per minute; 10 per hour")
@require_api_key
def quick_scan():
    """
    Quick threat assessment endpoint
    Requires: X-API-KEY header, target in ALLOWED_NETWORKS
    """
    try:
        # Get target from request
        data = request.get_json()
        if not data or not data.get('target'):
            audit_logger.warning(f"INVALID_REQUEST: No target provided from {request.remote_addr}")
            return jsonify({"error": "No target provided"}), 400
        
        target = data.get('target').strip()
        
        # Validate target format
        try:
            ipaddress.ip_address(target)
        except ValueError:
            audit_logger.warning(f"INVALID_TARGET: Invalid IP format '{target}' from {request.remote_addr}")
            return jsonify({"error": "Invalid target IP format"}), 400
        
        # Check if target is in allowed networks
        if not is_target_allowed(target):
            audit_logger.warning(f"UNAUTHORIZED_TARGET: Target '{target}' not in allowed networks from {request.remote_addr}")
            return jsonify({"error": "Target IP is not in allowed assessment scope"}), 403
        
        # Perform scan
        audit_logger.info(f"SCAN_INITIATED: Target '{target}' from {request.remote_addr}")
        logger.info(f"Starting nmap scan on target: {target}")
        
        try:
            nm = nmap.PortScanner()
            nm.scan(target, arguments="-sV -p 1-1024 --host-timeout 30s")
            
            # Calculate risk score based on open ports and services
            risk_data = []
            open_ports = 0
            
            if nm.all_hosts():
                for host in nm.all_hosts():
                    for proto in nm[host].all_protocols():
                        ports = nm[host][proto].keys()
                        for port in ports:
                            state = nm[host][proto][port]['state']
                            service = nm[host][proto][port].get('name', 'unknown')
                            if state == 'open':
                                open_ports += 1
                                risk_data.append({
                                    "port": port,
                                    "service": service,
                                    "state": state
                                })
            
            risk_score = min(open_ports * 15, 100)
            
            # Log successful scan
            audit_logger.info(f"SCAN_COMPLETED: Target '{target}' - {open_ports} open ports, risk score {risk_score}")
            
            return jsonify({
                "target": target,
                "open_ports": open_ports,
                "risk_score": risk_score,
                "details": risk_data,
                "timestamp": datetime.utcnow().isoformat()
            }), 200
        
        except nmap.nmap.PortScannerError as e:
            logger.error(f"Nmap scan error for {target}: {str(e)}")
            audit_logger.error(f"SCAN_ERROR: Target '{target}' - {str(e)}")
            return jsonify({"error": "Scan failed"}), 500
    
    except Exception as e:
        logger.error(f"Unexpected error in quick_scan: {str(e)}")
        audit_logger.error(f"CRITICAL_ERROR: {str(e)}")
        return jsonify({"error": "Internal server error"}), 500


@app.errorhandler(429)
def ratelimit_handler(e):
    """Handle rate limit exceeded"""
    audit_logger.warning(f"RATE_LIMIT_EXCEEDED: {request.remote_addr} - {e}")
    return jsonify({
        "error": "Rate limit exceeded. Maximum 2 requests per minute, 10 per hour."
    }), 429


if __name__ == "__main__":
    logger.info("="*60)
    logger.info("Starting Kioni Scanner Service on 127.0.0.1:6000 (internal only)")
    logger.info(f"API Key validation: {'ENABLED' if API_KEY else 'DISABLED (dev mode)'}")
    logger.info(f"Network whitelisting: {'ENABLED' if ALLOWED_NETWORKS else 'DISABLED (all targets allowed)'}")
    logger.info(f"Rate limiting: ENABLED (2/min, 10/hour)")
    logger.info("="*60)
    
    # Bind to localhost only for security
    app.run(host='127.0.0.1', port=6000, debug=False)
