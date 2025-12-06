const path = require('path');

module.exports = {
  entry: './frontend/main.js', // Arquivo principal do seu JS
  output: {
    path: path.resolve(__dirname, 'public', 'assets', 'js'),
    filename: 'bundle.js',
  },

  mode: process.env.NODE_ENV === 'production' ? 'production' : 'development',

  module: {
    rules: [
      {
        test: /\.js$/, // Processa todos .js
        exclude: /node_modules/,
        use: {
          loader: 'babel-loader',
          options: {
            presets: [
              ['@babel/preset-env', { targets: "defaults" }]
            ]
          }
        }
      }
    ]
  },

  devtool: 'source-map', // Facilita debug no navegador

  watchOptions: {
    ignored: /node_modules/,
  }
};
