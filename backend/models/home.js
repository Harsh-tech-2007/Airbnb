const db = require("../utils/database_util.js");

module.exports = class Home {
  constructor(house_name, price, location, rating, photoUrl, id) {
    this.house_name = house_name;
    this.price = price;
    this.location = location;
    this.rating = rating;
    this.photoUrl = photoUrl;
    this.id = id;
  }
  save() {
    if (this.id) {
      // update
      return db.execute(
        "UPDATE homes SET house_name=?, price=?, location=?, rating=?, photoUrl=? WHERE id=?",
        [
          this.house_name,
          this.price,
          this.location,
          this.rating,
          this.photoUrl,
          this.id,
        ],
      );
    } else {
      // insert
      return db.execute(
        "INSERT INTO homes (house_name, price, location, rating, photoUrl) VALUES (?, ?, ?, ?, ?)",
        [
          this.house_name,
          this.price,
          this.location,
          this.rating,
          this.photoUrl,
        ],
      );
    }
  }

  static fetchAll() {
    return db.execute("SELECT * FROM homes");
  }

  static findById(homeId) {
    return db.execute("SELECT * FROM homes WHERE id=?", [homeId]);
  }

  static deleteById(homeId) {
    return db.execute("DELETE FROM homes WHERE id=?", [homeId]);
  }
};
