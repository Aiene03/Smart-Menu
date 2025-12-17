const createExpoWebpackConfigAsync = require('@expo/webpack-config');

module.exports = async function (env, argv) {
  const config = await createExpoWebpackConfigAsync(env, argv);

  // Add custom rules for handling .wasm files
  config.module.rules.push({
    test: /\.wasm$/,
    type: "asset/resource",
  });

  return config;
};
