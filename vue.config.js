module.exports = {
    publicPath: './', 
    configureWebpack: { 
      devServer: {
        hot: false,
        liveReload: false,
        inline: false
      }
    }
  };
  