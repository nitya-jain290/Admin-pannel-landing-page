from pymongo import MongoClient

client = MongoClient("mongodb://localhost:27017/")

db = client["flipr_db"]   # 👈 IMPORTANT

projects = db["projects"]
clients = db["clients"]
contacts = db["contacts"]
newsletters = db["newsletters"]


