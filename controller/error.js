const path = require("path")
const rootdir = require("../utils/path_util.js")

exports.error=(req, res, next) => {
    res.render("404", {});
}