import fs from 'fs';
import path from 'path';
export var getConfig = function getConfig(specifier) {
  var configPath = path.resolve(__dirname, '..', '..', '..', 'configs', 'deprecated.json');
  var source = fs.readFileSync(configPath, 'utf8');
  var parsedConfig = JSON.parse(source);
  return parsedConfig[specifier];
};