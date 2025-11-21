from flask import Flask, request, jsonify
import nmap

app = Flask(__name__)

@app.route('/scan', methods=['POST'])
def scan():
    target = request.json.get("target")
    if not target:
        return jsonify({"error": "No target provided"}), 400

    try:
        nm = nmap.PortScanner()
        nm.scan(target, arguments="-sV")
        # Simple risk score: number of open ports
        open_ports = sum([len(nm[host].all_protocols()) for host in nm.all_hosts()]) if nm.all_hosts() else 0
        risk_score = min(open_ports * 10, 100)  # cap at 100
        return jsonify({
            "target": target,
            "open_ports": open_ports,
            "risk_score": risk_score
        })
    except Exception as e:
        return jsonify({"error": str(e)}), 500

if __name__ == "__main__":
    app.run(port=6000)
