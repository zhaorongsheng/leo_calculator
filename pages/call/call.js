// pages/call/call.js
var util = require('../../utils/util.js')

Page({
  data: {
    callPrice: '',          // call价格
    underlyingPrice: '',    // 标的价格
    expiryDate: '',         // 到期日期 YYYY-MM-DD
    today: '',              // 今天日期
    minDate: '',             // 最小可选日期（明天）
    result: '',             // 计算结果（百分比字符串）
    resultRaw: null,        // 原始结果
    daysRemaining: '',      // 剩余天数
    errorMsg: ''            // 错误提示
  },

  onLoad: function () {
    var today = util.getToday();
    var minDate = util.getDateAfter(1);
    var defaultExpiry = util.getDateAfter(30);
    this.setData({
      today: today,
      minDate: minDate,
      expiryDate: defaultExpiry
    });
  },

  // 输入call价格
  onCallPriceInput: function (e) {
    this.setData({ callPrice: e.detail.value, errorMsg: '', result: '' });
  },

  // 输入标的价格
  onUnderlyingPriceInput: function (e) {
    this.setData({ underlyingPrice: e.detail.value, errorMsg: '', result: '' });
  },

  // 选择到期日期
  onDateChange: function (e) {
    this.setData({ expiryDate: e.detail.value, errorMsg: '', result: '' });
  },

  // 计算
  onCalculate: function () {
    var callPrice = parseFloat(this.data.callPrice);
    var underlyingPrice = parseFloat(this.data.underlyingPrice);
    var expiryDate = this.data.expiryDate;

    // 校验输入
    if (!this.data.callPrice || isNaN(callPrice) || callPrice <= 0) {
      this.setData({ errorMsg: '请输入有效的 call 价格', result: '' });
      return;
    }
    if (!this.data.underlyingPrice || isNaN(underlyingPrice) || underlyingPrice <= 0) {
      this.setData({ errorMsg: '请输入有效的标的价格', result: '' });
      return;
    }
    if (!expiryDate) {
      this.setData({ errorMsg: '请选择到期日期', result: '' });
      return;
    }

    // 计算天数
    var today = new Date();
    today.setHours(0, 0, 0, 0);
    var expiry = new Date(expiryDate);
    expiry.setHours(23, 59, 59, 999);
    var days = util.daysBetween(today, expiry);

    if (days <= 0) {
      this.setData({ errorMsg: '到期日期必须晚于今天', result: '' });
      return;
    }

    // 计算年化收益率
    var result = util.calcCall(callPrice, underlyingPrice, days);

    if (result === null) {
      this.setData({ errorMsg: '计算出错，请检查输入', result: '' });
      return;
    }

    this.setData({
      result: util.formatPercent(result),
      resultRaw: result,
      daysRemaining: days,
      errorMsg: ''
    });
  },

  // 重置
  onReset: function () {
    this.setData({
      callPrice: '',
      underlyingPrice: '',
      expiryDate: util.getDateAfter(30),
      result: '',
      resultRaw: null,
      daysRemaining: '',
      errorMsg: ''
    });
  }
});
