const path = require('path');

module.exports = (_env, { mode }) => ({
  entry: {
    index: './src/main-process/index.ts',
    'loadmill-agent': './src/agent-process/loadmill-agent.ts',
  },
  externals: {
    _http_common: '_http_common',
    jsonpath: 'jsonpath',
    vm2: 'vm2',
  },
  module: {
    rules: require('./webpack.rules'),
  },
  node: {
    __dirname: true,
  },
  optimization: {
    minimize: true,
  },
  output: {
    filename: '[name].js',
    path: path.resolve(__dirname, '.webpack/main'),
  },
  resolve: {
    alias: {
      ...(mode === 'development' && process.env.LOADMILL_AGENT_DIR && {
        '@loadmill/agent$': path.resolve(__dirname, process.env.LOADMILL_AGENT_DIR, 'dist'),
        '@loadmill/agent/dist/cli$': path.resolve(__dirname, process.env.LOADMILL_AGENT_DIR, 'dist/cli.js'),
      }),
      formidable: false,
      type: 'type-component',
    },
    extensions: ['.js', '.ts', '.jsx', '.tsx', '.css', '.json'],
  },
  target: 'electron-main',
});
