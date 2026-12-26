const path = require('path');

module.exports = {
  transpileDependencies: ['vuetify'],
  outputDir: 'dist',
  devServer: {
    proxy: {
      '/api': {
        target: 'https://q-guide-plus.vercel.app',
        changeOrigin: true,
      },
    },
  },
};
