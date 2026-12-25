/**
 * Quantumult X Geo Location Checker (ip-api.com / ipwho.is)
 *
 * 解析 ip-api.com 或 ipwho.is 的 JSON 响应，在 Quantumult X 中显示 IP 归属地和网络信息。
 *
 * 将以下配置添加到 [general] 段。
 * geo_location_checker = http://ip-api.com/json/?fields=21753855, https://raw.githubusercontent.com/harlanho4/Quantumult-X-Geo-Location-Checker/main/geo_location_checker.js
 *
 * 在查询地址的 fields 参数后追加 &lang=zh-CN 可请求中文地名。
 * 使用 ipwho.is 时，将第一个地址替换为 https://ipwho.is/?lang=zh-CN。
 */

(() => {
  const fail = (reason) => $done({
    title: '归属地查询失败',
    subtitle: reason,
    ip: '',
    description: reason,
  });

  if (typeof $response === 'undefined' || !$response) {
    return fail('未收到查询响应');
  }

  const status = Number($response.statusCode);
  if (status === 429) return fail('HTTP 429 · 查询过于频繁，请稍后重试');
  if (status && status !== 200) return fail('查询接口返回 HTTP ' + status);

  let data = $response.body;
  if (typeof data === 'string') {
    data = data.trim();
    if (!data) return fail('查询响应为空');
    try {
      data = JSON.parse(data);
    } catch (e) {
      return fail('查询接口返回了无效的 JSON');
    }
  }
  if (!data || typeof data !== 'object' || Array.isArray(data)) {
    return fail('查询响应格式异常');
  }
  if (data.status === 'fail' || data.success === false) {
    return fail('查询失败 · ' + (typeof data.message === 'string' ? data.message.slice(0, 80) : '接口拒绝了查询'));
  }

  // 将 ipwho.is 的嵌套字段映射到统一的显示格式。
  if (data.success === true && data.ip) {
    const network = data.connection || {};
    data = {
      query: data.ip,
      countryCode: data.country_code,
      country: data.country,
      regionName: data.region,
      city: data.city,
      isp: network.isp,
      org: network.org,
      as: network.asn ? 'AS' + network.asn : '',
      timezone: data.timezone && data.timezone.id,
      zip: data.postal,
      lat: data.latitude,
      lon: data.longitude,
    };
  }

  const clean = (val) => (typeof val === 'string' ? val.trim() : '');

  // 将两位国家或地区代码转换为旗帜 Emoji，格式无效时显示 🌐。
  const getFlag = (code) => {
    const cc = clean(code).toUpperCase();
    if (!/^[A-Z]{2}$/.test(cc)) return '🌐';
    if (cc === 'TW') return '🇨🇳'; // 如需显示 🇹🇼 可删除此行
    const normalized = cc === 'UK' ? 'GB' : cc;
    return String.fromCodePoint(
      0x1f1e6 + normalized.charCodeAt(0) - 65,
      0x1f1e6 + normalized.charCodeAt(1) - 65
    );
  };

  // 根据地名长度和连续英文字母粗略判断是否为中文地名。
  const isChinesePlace = (str) => {
    const s = clean(str);
    return s.length >= 2 && !/[a-zA-Z]{2,}/.test(s);
  };

  // 优先显示中文城市名，其次是中文省区名，其余情况优先显示国家或地区名。
  const pickTitlePlace = (city, regionName, country, countryCode) => {
    if (isChinesePlace(city)) return clean(city);
    if (isChinesePlace(regionName)) return clean(regionName);
    return clean(country) || clean(regionName) || clean(city) || clean(countryCode) || 'Unknown';
  };

  // 跳过空值，忽略大小写去重，按首次出现的顺序拼接。
  const uniqueJoin = (items, sep = ' · ') => {
    const seen = new Set();
    const result = [];
    for (const raw of items) {
      const val = clean(raw);
      if (!val) continue;
      const key = val.toLowerCase();
      if (!seen.has(key)) {
        seen.add(key);
        result.push(val);
      }
    }
    return result.join(sep);
  };

  const flag = getFlag(data.countryCode);
  const ip = clean(data.query);
  if (!ip && ![data.country, data.city, data.regionName, data.countryCode].some(clean)) {
    return fail('缺少 IP 和归属地字段，请检查查询地址');
  }
  const isp = clean(data.isp);
  const org = clean(data.org);
  const asRaw = clean(data.as);
  const asnNum = asRaw ? asRaw.split(/\s+/)[0] : '';
  const asName = clean(data.asname);
  const timezone = clean(data.timezone);
  const zip = clean(data.zip);

  // 主标题显示旗帜和归属地。
  const title = `${flag} ${pickTitlePlace(data.city, data.regionName, data.country, data.countryCode)}`;

  // 副标题优先显示组织名称，缺失时依次使用 ISP、自治系统名称和 IP 地址。
  const subtitle = org || isp || asName || ip;

  // 详情弹窗按类别分组，各组之间留一行空白。
  const sections = [];

  // 归属地摘要
  const locationText = uniqueJoin([data.country, data.regionName, data.city, data.district], ' · ');
  if (locationText) {
    sections.push(`${flag} ${locationText}`);
  }

  // 网络信息
  const netLines = [];
  if (ip) netLines.push(`IP: ${ip}`);
  if (isp) netLines.push(`ISP: ${isp}`);
  if (org && org.toLowerCase() !== isp.toLowerCase()) {
    netLines.push(`ORG: ${org}`);
  }
  const asnText = uniqueJoin([asnNum, asName], ' · ');
  if (asnText) netLines.push(`ASN: ${asnText}`);

  const tags = [];
  if (data.mobile === true) tags.push('移动网络');
  if (data.hosting === true) tags.push('机房托管');
  if (data.proxy === true) tags.push('代理');
  if (tags.length > 0) {
    netLines.push(`属性: ${tags.join(' · ')}`);
  }
  if (netLines.length > 0) {
    sections.push(netLines.join('\n'));
  }

  // 地理信息
  const geoLines = [];
  if (timezone) geoLines.push(`时区: ${timezone}`);
  if (zip) geoLines.push(`邮编: ${zip}`);
  if (Number.isFinite(data.lat) && Number.isFinite(data.lon)) {
    geoLines.push(`坐标: ${data.lat}, ${data.lon}`);
  }
  if (geoLines.length > 0) {
    sections.push(geoLines.join('\n'));
  }

  const description = sections.join('\n\n');

  $done({
    title,
    subtitle,
    ip,
    description,
  });
})();
