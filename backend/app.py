import os

from flask import Flask, jsonify, request
from flask_cors import CORS
from flask_sqlalchemy import SQLAlchemy

app = Flask(__name__)

CORS(app)

database_url = os.getenv("DATABASE_URL")

if database_url:
    database_url = database_url.replace(
        "postgres://",
        "postgresql://",
        1
    )

app.config["SQLALCHEMY_DATABASE_URI"] = database_url
app.config["SQLALCHEMY_TRACK_MODIFICATIONS"] = False

db = SQLAlchemy(app)


class Employee(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(100), nullable=False)
    email = db.Column(db.String(150), unique=True, nullable=False)
    role = db.Column(db.String(100), nullable=False)


@app.route("/")
def home():
    return jsonify({
        "message": "Flask API is running"
    })


@app.route("/api/employees", methods=["GET"])
def get_employees():
    employees = Employee.query.all()

    return jsonify([
        {
            "id": employee.id,
            "name": employee.name,
            "email": employee.email,
            "role": employee.role
        }
        for employee in employees
    ])


@app.route("/api/employees", methods=["POST"])
def create_employee():

    data = request.json

    employee = Employee(
        name=data["name"],
        email=data["email"],
        role=data["role"]
    )

    db.session.add(employee)
    db.session.commit()

    return jsonify({
        "message": "Employee created successfully"
    }), 201


with app.app_context():
    db.create_all()


if __name__ == "__main__":
    app.run(
        host="0.0.0.0",
        port=int(os.getenv("PORT", 5000))
    )