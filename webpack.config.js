// Builds src/ into web/assets/dist/, with the manifest.json that Twigpack reads (config/twigpack.php).
require('dotenv').config({quiet: true});

const path = require('path');
const CssMinimizerPlugin = require('css-minimizer-webpack-plugin');
const MiniCssExtractPlugin = require('mini-css-extract-plugin');
const {WebpackManifestPlugin} = require('webpack-manifest-plugin');

const devServerUrl = process.env.DEVSERVER_PUBLIC || 'http://localhost:8080';

module.exports = (env, argv) => {
    const dev = argv.mode !== 'production';

    return {
        entry: {
            app: './src/js/app.js',
        },
        output: {
            path: path.resolve(__dirname, 'web/assets/dist'),
            publicPath: dev ? `${devServerUrl}/` : (process.env.PUBLIC_PATH || '/assets/dist/'),
            filename: dev ? 'js/[name].js' : 'js/[name].[contenthash].js',
            clean: true,
        },
        devtool: dev ? 'inline-source-map' : 'source-map',
        module: {
            rules: [
                {
                    test: /\.css$/,
                    use: [
                        dev ? 'style-loader' : MiniCssExtractPlugin.loader,
                        {loader: 'css-loader', options: {importLoaders: 1}},
                        'postcss-loader',
                    ],
                },
            ],
        },
        plugins: [
            new MiniCssExtractPlugin({
                filename: 'css/[name].[contenthash].css',
            }),
            new WebpackManifestPlugin(),
        ],
        optimization: {
            minimizer: ['...', new CssMinimizerPlugin()],
        },
        devServer: {
            host: process.env.DEVSERVER_HOST || 'localhost',
            port: process.env.DEVSERVER_PORT || 8080,
            allowedHosts: 'all',
            headers: {'Access-Control-Allow-Origin': '*'},
            hot: true,
            static: false,
            // Reload the page when a template changes.
            watchFiles: ['templates/**/*'],
        },
    };
};
