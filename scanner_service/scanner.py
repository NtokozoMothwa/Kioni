from flask import Flask, request, jsonify
import nmap

app = Flask(__name__)

@app.route('/scan', methods=['POST'])
def scan():
    target = request.json.get("target")
    nm = nmap.PortScanner()
    nm.scan(target, arguments="-sV")
    return jsonify(nm[target])
    
if __name__ == "__main__":
    app.run(port=6000)
