from flask import Flask, render_template

app = Flask(__name__)

@app.route('/')
def home():
    # Esta es la landing page que presenta la propuesta de valor
    return render_template('index.html')

@app.route('/mapa')
def mapa():
    # Esta es la aplicación de mapa en sí
    return render_template('map.html')

if __name__ == '__main__':
    app.run(debug=True)