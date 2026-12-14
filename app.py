import os
import psycopg
from psycopg.rows import dict_row
from flask import Flask, render_template, request, redirect, url_for, flash
from flask_login import (
    LoginManager, UserMixin,
    login_user, logout_user, login_required, current_user
)
from flask_bcrypt import Bcrypt
from dotenv import load_dotenv
import os
from dotenv import load_dotenv

app = Flask(__name__)
app.secret_key = os.getenv("SECRET_KEY")


bcrypt = Bcrypt(app)

login_manager = LoginManager()
login_manager.init_app(app)
login_manager.login_view = "login"

load_dotenv()

DATABASE_URL = os.getenv("DATABASE_URL")

def conectar():
    return psycopg.connect(DATABASE_URL, row_factory=dict_row)

class Usuario(UserMixin):
    def __init__(self, id, nome):
        self.id = id
        self.nome = nome

@login_manager.user_loader
def carregar_usuario(user_id):
    with conectar() as conn:
        with conn.cursor() as cursor:
            cursor.execute(
                "SELECT * FROM users WHERE id = %s",
                (user_id,)
            )
            user = cursor.fetchone()

    if user:
        return Usuario(
            user["id"],
            user["username"],
        )

    return None


@app.route("/register", methods=["POST", "GET"])
def register():
    if request.method == "POST":
        username = request.form.get("user").strip()
        password = request.form.get("password").strip()

        if not username or not password:
            flash("algo errado tente novamente!")
            return redirect(url_for("register"))
        try:
            print("a")
            with conectar() as conn:
                with conn.cursor() as cursor:
                    cursor.execute("SELECT * FROM users WHERE username = %s", (username,))
                    resultado = cursor.fetchone()
                    print("a")

                    if resultado:
                        return redirect(url_for("register"))
                    
                    senha_hash = bcrypt.generate_password_hash(password).decode("utf-8")

                    cursor.execute("INSERT INTO users (username, password) VALUES(%s, %s)", (username, senha_hash))

                    return redirect(url_for("login"))

        except Exception:
            app.logger.exception("Erro ao registrar usuário")
            flash("Não foi possível fazer o registro, tente novamente.")

    return render_template("register.html")


@app.route("/login", methods=["POST", "GET"])
def login():

    if request.method == "POST":

        username = request.form.get("user").strip()
        password = request.form.get("password").strip()

        if not username or not password:
            return redirect(url_for("login"))

        with conectar() as conn:
            with conn.cursor() as cursor:
                cursor.execute("SELECT * FROM users WHERE username = %s", (username,))

                resultado = cursor.fetchone()

        if resultado and bcrypt.check_password_hash(resultado["password"], password):

            usuario = Usuario(
                resultado["id"],
                resultado["username"]
            )

            login_user(usuario)

            return redirect(url_for("home"))

        flash("Email ou senha incorreto")

    return render_template("login.html")


@app.route("/")
@login_required
def home():
    return render_template("home.html")

@app.route("/logout")
@login_required
def logout():
    logout_user()
    return redirect(url_for("login"))


if __name__ == "__main__":
    app.run(debug=True)

        
    
                

                

        