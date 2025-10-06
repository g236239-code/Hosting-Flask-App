import os, pickle
from flask import Flask, url_for, render_template, send_from_directory, jsonify, request
from flask_cors import CORS

app = Flask(__name__)

CORS(app)

@app.route("/")
def home():
	return render_template ("tutorial.html")

@app.route("/header")
def header():
	return render_template ("header.html")

@app.route("/start")
def start():
	return render_template ("start.html")

@app.route("/loading")
def loading():
	return render_template ("loading.html")

@app.route("/destination")
def solarSystem():
	with open("./" + url_for('static', filename='best_random_forest_model.pkl'), 'rb') as file:
		AIModel = pickle.load(file)
	return render_template ("solarSystem.html")

@app.route("/earth")
def earth():
	return render_template ("earth.html")

@app.route('/favicon.png')
def favicon():
    return send_from_directory(os.path.join(app.root_path, 'static'), 'favicon.png', mimetype='image/vnd.microsoft.icon')


@app.route('/receive_json', methods=['POST'])
def receive_json():
    # Parse incoming JSON
    data = request.get_json(silent=True)
    if data is None:
        return jsonify({'status': 'error', 'message': 'Invalid JSON'}), 400

    # Now `data` is a Python dict you can process
    # For example, save to file:
    with open('data.json', 'w') as f:
        import json
        json.dump(data, f)
    processed = AIModel.predict(data.values)

    return jsonify({'status': 'success', 'received': data}), 200


@app.route('/Suitability')
def suitability():
    data = { "suitability": processed }
    return jsonify(data)


if __name__ == "__main__":
	app.run(debug=True)