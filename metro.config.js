const { getDefaultConfig } = require("expo/metro-config");
const path = require("path");

const projectRoot = __dirname;
const participantDetectionRoot = path.resolve(projectRoot, "../participant_detection");

const config = getDefaultConfig(projectRoot);
config.watchFolders = [participantDetectionRoot];

module.exports = config;
