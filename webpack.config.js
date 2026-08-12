import path from "path";
import { fileURLToPath } from "url";
import webpack from "webpack";
import MiniCssExtractPlugin from "mini-css-extract-plugin";
import HtmlWebpackPlugin from "html-webpack-plugin";

// -------------------------------------------------------------------
// ESM __dirname replacement
// -------------------------------------------------------------------
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// -------------------------------------------------------------------
// MAIN CONFIG EXPORT
// -------------------------------------------------------------------
export default (env = {}, argv = {}) => {
  const mode = argv.mode || "development";
  const isProduction = mode === "production";

  const port = process.env.PORT || 8080;

  // -------------------------------------------------------------------
  // ENTRY + OUTPUT
  //
  // Production builds package the PLUGIN MODULE ONLY to /lib as a UMD
  // library; development serves the demo shell (index.js) that imports
  // the plugin directly. This split is the packaging pattern consumers
  // rely on — keep entry, libraryName, package.json main, and the
  // plugin filename in sync (see AGENTS.md consistency set).
  // -------------------------------------------------------------------
  const entryFile = isProduction
    ? "./src/app/spyne-notify-plugin.js"
    : "./src/index.js";

  const libraryName = "spyne-notify-plugin";

  // -------------------------------------------------------------------
  // EXTERNALS — the plugin never bundles the framework
  // -------------------------------------------------------------------
  const externals = isProduction
    ? [
      {
        spyne: {
          commonjs: "spyne",
          commonjs2: "spyne",
          amd: "spyne",
          root: "spyne",
        },
      },
    ]
    : [];

  // -------------------------------------------------------------------
  // OPTIMIZATION
  // -------------------------------------------------------------------
  const optimization = isProduction
    ? { splitChunks: false, runtimeChunk: false }
    : {
      splitChunks: {
        cacheGroups: {
          common: {
            test: /[\\/]node_modules[\\/]/,
            name: "vendor",
            chunks: "all",
          },
        },
      },
    };

  // -------------------------------------------------------------------
  // PLUGINS
  // -------------------------------------------------------------------
  const plugins = [
    new webpack.DefinePlugin({
      NODE_ENV: JSON.stringify(process.env.NODE_ENV),
    }),
  ];

  if (isProduction) {
    plugins.push(
      new MiniCssExtractPlugin({
        filename: "css/[name].css",
      })
    );
  } else {
    plugins.push(
      new HtmlWebpackPlugin({
        template: "./src/index.tmpl.html",
        minify: false,
      })
    );
  }

  // -------------------------------------------------------------------
  // MODULE RULES
  // -------------------------------------------------------------------
  const rules = [
    {
      test: /\.html$/,
      loader: "html-loader",
      options: { minimize: false, esModule: false },
    },
    {
      test: /\.(sa|sc|c)ss$/,
      use: [
        "style-loader",
        "css-loader",
        { loader: "sass-loader", options: { sourceMap: !isProduction } },
      ],
    },
    {
      test: /\.(png|jpe?g|gif|svg)$/i,
      type: "asset",
    },
  ];

  // -------------------------------------------------------------------
  // DEV SERVER
  // -------------------------------------------------------------------
  const devServer = {
    static: [{ directory: path.join(__dirname, "src") }],
    historyApiFallback: true,
    devMiddleware: { publicPath: "/" },
    port,
  };

  // -------------------------------------------------------------------
  // FINAL CONFIG
  // -------------------------------------------------------------------
  return {
    mode,
    stats: isProduction ? "none" : {
      warningsFilter: [/sass-loader/, /Deprecation Warning/],
    },
    entry: entryFile,
    externals,
    output: {
      filename: isProduction
        ? `${libraryName}.min.js`
        : "public/js/[name].js",
      path: path.resolve(__dirname, "lib"),
      clean: true,
      publicPath: "/",
      library: { name: libraryName, type: "umd" },
    },
    watchOptions: { aggregateTimeout: 200, poll: 1000 },
    devtool: isProduction ? false : "inline-source-map",
    devServer,
    plugins,
    optimization,
    module: { rules },
    resolve: { extensions: [".js", ".css"] },
  };
};
