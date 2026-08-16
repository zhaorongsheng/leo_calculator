// utils/util.js - 公共工具函数

/**
 * 格式化日期为 YYYY-MM-DD
 */
function formatDate(date) {
  var year = date.getFullYear();
  var month = date.getMonth() + 1;
  var day = date.getDate();
  return [year, month, day].map(formatNumber).join('-');
}

function formatNumber(n) {
  n = n.toString();
  return n[1] ? n : '0' + n;
}

/**
 * 计算两个日期之间的天数差（向上取整，不足一天算一天）
 * @param {Date} startDate 开始日期
 * @param {Date} endDate 结束日期
 * @returns {number} 天数差
 */
function daysBetween(startDate, endDate) {
  var msPerDay = 24 * 60 * 60 * 1000;
  var diff = endDate.getTime() - startDate.getTime();
  if (diff <= 0) return 0;
  return Math.ceil(diff / msPerDay);
}

/**
 * 计算年化收益率（PUT）
 * 公式: put价格 / (标的价格 - put价格) * 365 / 天数
 * @param {number} putPrice put价格
 * @param {number} underlyingPrice 标的价格
 * @param {number} days 到期天数
 * @returns {number|null} 年化收益率（小数，如0.25表示25%）
 */
function calcPut(putPrice, underlyingPrice, days) {
  if (putPrice <= 0 || underlyingPrice <= 0 || days <= 0) return null;
  var denominator = underlyingPrice - putPrice;
  if (denominator <= 0) return null; // 标的价格必须大于put价格
  return (putPrice / denominator) * (365 / days);
}

/**
 * 计算年化收益率（CALL）
 * 公式: call价格 / 标的价格 * 365 / 天数
 * @param {number} callPrice call价格
 * @param {number} underlyingPrice 标的价格
 * @param {number} days 到期天数
 * @returns {number|null} 年化收益率（小数）
 */
function calcCall(callPrice, underlyingPrice, days) {
  if (callPrice <= 0 || underlyingPrice <= 0 || days <= 0) return null;
  return (callPrice / underlyingPrice) * (365 / days);
}

/**
 * 格式化百分比显示
 * @param {number} ratio 小数比率
 * @returns {string} 百分比字符串
 */
function formatPercent(ratio) {
  if (ratio === null || ratio === undefined || isNaN(ratio)) return '--';
  return (ratio * 100).toFixed(2) + '%';
}

/**
 * 获取今天的日期字符串 YYYY-MM-DD
 */
function getToday() {
  return formatDate(new Date());
}

/**
 * 获取 N 天后的日期字符串
 */
function getDateAfter(days) {
  var d = new Date();
  d.setDate(d.getDate() + days);
  return formatDate(d);
}

module.exports = {
  formatDate: formatDate,
  daysBetween: daysBetween,
  calcPut: calcPut,
  calcCall: calcCall,
  formatPercent: formatPercent,
  getToday: getToday,
  getDateAfter: getDateAfter
};
