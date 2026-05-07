const db = require("./db");

exports.createUser = (name, email, password, role, callback) => {
    db.run(
        `INSERT INTO users(name,email,password,role) VALUES(?,?,?,?)`,
        [name, email, password, role],
        callback
    );
};

exports.findUserByEmail = (email, callback) => {
    db.get(
        "SELECT * FROM users WHERE email=?",
        [email],
        callback
    );
};

exports.findUserById = (id, callback) => {
    db.get(
        "SELECT * FROM users WHERE id=?",
        [id],
        callback
    );
};