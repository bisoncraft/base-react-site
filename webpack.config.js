// Path utility for absolute paths
const path = require('path');
// Plugin to generate the HTML file and inject the bundle
const HtmlWebpackPlugin = require('html-webpack-plugin');

module.exports = {
  // Application entry point
  entry: './src/index.tsx',

  // Output settings for the bundled file
  output: {
    path: path.resolve(__dirname, 'dist'),
    filename: 'bundle.[contenthash].js', // Use contenthash for cache busting
    clean: true, // Clean the output directory before emit
  },

  // Configuration for the Webpack Dev Server
  devServer: {
    static: path.join(__dirname, 'dist'),
    compress: true,
    port: 8080,
    open: true, // Open the browser automatically
    hot: true, // Enable Hot Module Replacement (HMR)
  },

  // File resolution settings
  resolve: {
    // Add '.ts' and '.tsx' as resolvable extensions.
    extensions: ['.ts', '.tsx', '.js', '.json'],
  },

  module: {
    rules: [
      // 1. TypeScript/React Rule
      {
        test: /\.(ts|tsx)$/i,
        exclude: /node_modules/,
        use: 'ts-loader', // Use ts-loader to process TypeScript/TSX files
      },
      // 2. Sass/CSS Rule
      {
        test: /\.s[ac]ss$/i,
        use: [
          // Inject CSS into the DOM (for development)
          'style-loader',
          // Translates CSS into CommonJS
          'css-loader',
          // Compiles Sass to CSS
          'sass-loader',
        ],
      },
      // 3. Asset/Image Rule (for handling images, fonts, etc.)
      {
        test: /\.(png|svg|jpg|jpeg|gif)$/i,
        type: 'asset/resource',
      },
    ],
  },

  plugins: [
    // Generates an index.html file and injects the bundled JS.
    new HtmlWebpackPlugin({
      template: './src/index.html', // Path to your source HTML file
      filename: 'index.html',
      title: 'Bisoncraft React App',
    }),
  ],

  // Set to 'none', 'development', or 'production'
  mode: 'development',
};
