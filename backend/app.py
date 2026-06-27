# app.py
from flask import Flask, jsonify
from flask_cors import CORS
import psutil


#linux data grabbers:
celsius = -1
with open("/sys/class/thermal/thermal_zone0/temp", "r") as file:
    raw_temp = int(file.read().strip())
    celsius = raw_temp/1000.0

hours = -1
days = -1
with open("/proc/uptime", "r") as file:
    rawTime = int(file.read().strip())
    mins = rawtime/60
    hours = (mins*60)%24
    days = (mins*60)/24

app = Flask(__name__)
CORS(app) # Allows your React app to safely query this server

@app.route('/api/stats', methods=['GET'])
def get_stats():
    # Fetching real system load metrics
    return jsonify({
        "cpu_usage": f"{psutil.cpu_percent()}%",
        "ram_usage": f"{psutil.virtual_memory().percent}%",

        "temp": f"{raw_temp:.2f}°C",
        "hours": f"{hours} hours",
        "days": f"{days} Days",
        "uptime": "Up and running"
    })

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5001)

