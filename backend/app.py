# app.py
from flask import Flask, jsonify
from flask_cors import CORS
import psutil

app = Flask(__name__)
CORS(app) # Allows your React app to safely query this server

@app.route('/api/stats', methods=['GET'])
def get_stats():
    # Fetching real system load metrics
    return jsonify({
        "cpu_usage": f"{psutil.cpu_percent()}%",
        "ram_usage": f"{psutil.virtual_memory().percent}%",
        "temp": "44°C",  # If on Linux/Pi, parse /sys/class/thermal/thermal_zone0/temp
        "uptime": "Up and running"
    })

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5001)

