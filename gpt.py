import os
from flask import Flask, render_template, request, jsonify
import openai

app = Flask(__name__, static_folder='.', template_folder='.')
openai.api_key = "YOUR_OPENAI_API_KEY"

@app.route("/")
def index():
    return render_template("main.html")

@app.route("/api/chat", methods=["POST"])
def chat():
    message = request.json.get("message")
    completion = openai.ChatCompletion.create(
        model="gpt-3.5-turbo",
        messages=[
            {"role": "user", "content": message}
        ]
    )

    reply = completion.choices[0].message
    return jsonify(reply=reply)
    
if __name__ == "__main__":
    app.run(host='0.0.0.0', debug=True)

