const { getDefaultConfig } = require("expo/metro-config");

const config = getDefaultConfig(__dirname);

// Abaikan folder backend saat bundling aplikasi
config.resolver.blockList = [/backend[\/\\].*/];

module.exports = config;