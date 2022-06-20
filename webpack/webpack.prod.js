const path = require('path');
const webpack = require('webpack');

module.exports = {
  mode: 'production',
  // devtool: 'source-map',
  output: {
    path: path.resolve(__dirname, '..', './build'),
    publicPath: '/',
    clean: true,
    filename: '[name].[contenthash].js',
  },
  // optimization: {
  //   usedExports: true,
  //   runtimeChunk: 'single',
  //   splitChunks: {
  //     cacheGroups: {
  //       vendor: {
  //         test: /[\\/]node_modules[\\/]/,
  //         name: 'vendors',
  //         chunks: 'all',
  //       },
  //     },
  //   },
  // },
  plugins: [
    new webpack.DefinePlugin({
      'process.env.name': JSON.stringify('Production'),
    }),
  ],
};
