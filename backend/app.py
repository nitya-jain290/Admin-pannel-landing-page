from flask import Flask, request, jsonify
from flask_cors import CORS
from db import *
from db import projects, clients, contacts, newsletters
from db import projects, clients, contacts, newsletters



app = Flask(__name__)
CORS(app)

# ---------------- PROJECTS ----------------
@app.route("/")
def home():
    return "Backend is running"

@app.route("/projects", methods=["POST"])
def add_project():
    data = request.json
    projects.insert_one(data)
    return jsonify({"message": "Project added"})

@app.route("/projects", methods=["GET"])
def get_projects():
    data = list(projects.find({}, {"_id": 0}))
    return jsonify(data)

# ---------------- CLIENTS ----------------
@app.route("/clients", methods=["POST"])
def add_client():
    clients.insert_one(request.json)
    return jsonify({"message": "Client added"})

@app.route("/clients", methods=["GET"])
def get_clients():
    data = list(clients.find({}, {"_id": 0}))
    return jsonify(data)

# ---------------- CONTACT FORM ----------------
@app.route("/contact", methods=["POST"])
def add_contact():
    contacts.insert_one(request.json)
    return jsonify({"message": "Contact saved"})

@app.route("/contact", methods=["GET"])
def get_contacts():
    data = list(contacts.find({}, {"_id": 0}))
    return jsonify(data)

# ---------------- NEWSLETTER ----------------
@app.route("/newsletter", methods=["POST"])
def add_newsletter():
    newsletters.insert_one(request.json)
    return jsonify({"message": "Email subscribed"})

@app.route("/newsletter", methods=["GET"])
def get_newsletters():
    data = list(newsletters.find({}, {"_id": 0}))
    return jsonify(data)

# ---------------- RUN ----------------
if __name__ == "__main__":
    app.run(debug=True)
