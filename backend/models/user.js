const db = require("../utils/database_util.js");

module.exports = class User {
  constructor(name, email, password, userType, id) {
    this.name = name;
    this.email = email;
    this.password = password;
    this.userType = userType;
    this.id = id;
  }

  save() {
    if (this.id) {
      return db.execute(
        "UPDATE users SET name=?, email=?, password=?, userType=? WHERE id=?",
        [this.name, this.email, this.password, this.userType, this.id],
      );
    }

    return db.execute(
      "INSERT INTO users (name, email, password, userType) VALUES (?, ?, ?, ?)",
      [this.name, this.email, this.password, this.userType],
    );
  }

  static fetchAll() {
    return db.execute("SELECT * FROM users");
  }

  static findById(userId) {
    return db.execute("SELECT * FROM users WHERE id=?", [userId]);
  }

  static findByEmail(email) {
    return db.execute("SELECT * FROM users WHERE email=?", [email]);
  }

  static deleteById(userId) {
    return db.execute("DELETE FROM users WHERE id=?", [userId]);
  }
};
