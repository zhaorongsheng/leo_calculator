// pages/index/index.js
Page({
  data: {},

  goToPut: function () {
    wx.navigateTo({
      url: '/pages/put/put'
    });
  },

  goToCall: function () {
    wx.navigateTo({
      url: '/pages/call/call'
    });
  }
});
