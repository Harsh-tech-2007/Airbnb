const fs = require("fs");
const path = require("path");
const rootDir = require("../utils/path_util");

module.exports = class fav {

  static addTofav(id, callback) {
    id = String(id);

    fav.getfav((favourites) => {

      if (favourites.includes(id)) {
        return callback("Already included");
      }

      favourites.push(id);

      const FavDataPath = path.join(rootDir, "data", "fav.json");

      fs.writeFile(
        FavDataPath,
        JSON.stringify(favourites, null, 2),
        callback
      );
    });
  }

  static getfav(callback) {
    const FavDataPath = path.join(rootDir, "data", "fav.json");

    fs.readFile(FavDataPath, "utf8", (err, data) => {

      // If the file doesn't exist
      if (err) {
        return callback([]);
      }

      // If the file is empty
      if (!data.trim()) {
        return callback([]);
      }

      try {
        const favourites = JSON.parse(data);
        callback(favourites);
      } catch (error) {
        console.error("Invalid JSON in fav.json:", error);
        callback([]);
      }

    });
  }

  static deletefav(id, callback) {
    id = String(id);

    fav.getfav((favourites) => {
      const index = favourites.indexOf(id);
      if (index !== -1) {
        favourites.splice(index, 1);
      }

      const FavDataPath = path.join(rootDir, "data", "fav.json");

      fs.writeFile(
        FavDataPath,
        JSON.stringify(favourites, null, 2),
        callback
      );
    });
  }

};