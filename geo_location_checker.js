// Quantumult X Geo Location Checker (ip-api.com)
//
// 配置示例 ([general]):
// geo_location_checker = http://ip-api.com/json/?fields=21753855, https://raw.githubusercontent.com/harlanho4/Quantumult-X-Geo-Location-Checker/main/geo_location_checker.js
//
// 在查询地址的 fields 参数后追加 &lang=zh-CN 可请求中文地名。
// 可按需调整 fields 掩码，详情仅展示响应中可用的信息。

if (typeof $response === "undefined" || !$response || !$response.body) {
  $done(null);
} else {
  handleGeoResponse($response);
}

function handleGeoResponse(resp) {
  var statusCode = resp.statusCode;
  if (
    statusCode !== undefined &&
    statusCode !== null &&
    statusCode != 200 &&
    !/\b200\b/.test(String(statusCode))
  ) {
    $done(null);
    return;
  }

  var data;
  try {
    data = typeof resp.body === "string" ? JSON.parse(resp.body) : resp.body;
  } catch (e) {
    $done(null);
    return;
  }

  if (!data || typeof data !== "object" || Array.isArray(data) || data.status === "fail") {
    $done(null);
    return;
  }

  function clean(val) {
    return typeof val === "string" ? val.trim() : "";
  }

  // 将两位国家或地区代码转换为旗帜 Emoji，格式无效时显示 🌐。
  function getFlag(code) {
    var cc = clean(code).toUpperCase();
    if (!/^[A-Z]{2}$/.test(cc)) return "🌐";
    if (cc === "TW") return "🇨🇳"; // 如需显示 🇹🇼 可删除此行
    var normalized = cc === "UK" ? "GB" : cc;
    var first = 0xdde6 + normalized.charCodeAt(0) - 65;
    var second = 0xdde6 + normalized.charCodeAt(1) - 65;
    return String.fromCharCode(0xd83c, first, 0xd83c, second);
  }

  // 判断是否为中文地名（至少 2 个字符、包含汉字且不含连续英文字母）。
  function isChinesePlace(str) {
    var s = clean(str);
    return s.length >= 2 && /[\u4e00-\u9fff]/.test(s) && !/[a-zA-Z]{2,}/.test(s);
  }

  // 优先显示中文城市名，其次是中文省区名，其余情况优先显示国家或地区名。
  function pickTitlePlace(city, regionName, country, countryCode) {
    if (isChinesePlace(city)) return clean(city);
    if (isChinesePlace(regionName)) return clean(regionName);
    return clean(country) || clean(regionName) || clean(city) || clean(countryCode) || "Unknown";
  }

  // 跳过空值，忽略大小写去重，按首次出现的顺序拼接。
  function uniqueJoin(items, sep) {
    var seen = {};
    var result = [];
    for (var i = 0; i < items.length; i++) {
      var val = clean(items[i]);
      if (!val) continue;
      var key = val.toLowerCase();
      if (!Object.prototype.hasOwnProperty.call(seen, key)) {
        seen[key] = true;
        result.push(val);
      }
    }
    return result.join(sep);
  }

  var flag = getFlag(data.countryCode);
  var ip = clean(data.query);
  var isp = clean(data.isp);
  var org = clean(data.org);
  var asRaw = clean(data.as);
  var asnNum = asRaw ? asRaw.split(/\s+/)[0] : "";
  var asName = clean(data.asname);
  var timezone = clean(data.timezone);
  var zip = clean(data.zip);

  // 主标题显示旗帜和归属地。
  var title = flag + " " + pickTitlePlace(data.city, data.regionName, data.country, data.countryCode);

  // 副标题优先显示组织名称，缺失时依次使用 ISP、自治系统名称和 IP 地址。
  var subtitle = org || isp || asName || ip;

  // 详情弹窗按类别分组，各组之间留一行空白。
  var sections = [];

  // 归属地摘要
  var locationText = uniqueJoin([data.country, data.regionName, data.city, data.district], " · ");
  if (locationText) {
    sections.push(flag + " " + locationText);
  }

  // 网络信息
  var netLines = [];
  if (ip) netLines.push("IP: " + ip);
  if (isp) netLines.push("ISP: " + isp);
  if (org && org.toLowerCase() !== isp.toLowerCase()) {
    netLines.push("ORG: " + org);
  }
  var asnText = uniqueJoin([asnNum, asName], " · ");
  if (asnText) netLines.push("ASN: " + asnText);

  var tags = [];
  if (data.mobile === true) tags.push("移动网络");
  if (data.hosting === true) tags.push("机房托管");
  if (data.proxy === true) tags.push("代理");
  if (tags.length > 0) {
    netLines.push("属性: " + tags.join(" · "));
  }
  if (netLines.length > 0) {
    sections.push(netLines.join("\n"));
  }

  // 地理信息
  var geoLines = [];
  if (timezone) geoLines.push("时区: " + timezone);
  if (zip) geoLines.push("邮编: " + zip);
  if (typeof data.lat === "number" && typeof data.lon === "number" && isFinite(data.lat) && isFinite(data.lon)) {
    geoLines.push("坐标: " + data.lat + ", " + data.lon);
  }
  if (geoLines.length > 0) {
    sections.push(geoLines.join("\n"));
  }

  var description = sections.join("\n\n");

  $done({
    title: title,
    subtitle: subtitle,
    ip: ip,
    description: description,
  });
}
