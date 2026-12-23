const { defineConfig } = require('@vue/cli-service')
module.exports = defineConfig({
  publicPath: process.env.NODE_ENV === 'production' ? './' : '/',
  productionSourceMap: false,
  transpileDependencies: true, pluginOptions: { vuetify: {} }, parallel: false
})
