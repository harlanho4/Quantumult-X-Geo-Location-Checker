// Quantumult X Geo Location Checker (ip-api.com)
//
// 配置示例 ([general]):
// geo_location_checker = http://ip-api.com/json/?fields=21753855, https://raw.githubusercontent.com/harlanho4/Quantumult-X-Geo-Location-Checker/main/geo_location_checker.js
//
// 在查询地址的 fields 参数后追加 &lang=zh-CN 可请求中文地名。
// 可按需调整 fields 掩码，详情仅展示响应中可用的信息。

if ($response.statusCode !== 200) {
  $done(null);
}

const citytest = /[a-zA-Z]+[a-zA-Z]+/;

function clean(val) {
  return typeof val === 'string' ? val.trim() : '';
}

function isChinesePlace(str) {
  const s = clean(str);
  return s.length >= 2 && /[\u4e00-\u9fff]/.test(s) && !citytest.test(s);
}

function letterCheck(para, paraa, paraaa, countryCode) {
  if (isChinesePlace(para)) return clean(para);
  if (isChinesePlace(paraa)) return clean(paraa);
  return clean(paraaa) || clean(paraa) || clean(para) || clean(countryCode) || 'Unknown';
}

function uniqueJoin(items, sep) {
  const result = [];
  for (let i = 0; i < items.length; i++) {
    const val = clean(items[i]);
    if (!val) continue;
    let exists = false;
    for (let j = 0; j < result.length; j++) {
      if (result[j].toLowerCase() === val.toLowerCase()) {
        exists = true;
        break;
      }
    }
    if (!exists) {
      result.push(val);
    }
  }
  return result.join(sep);
}

const flags = new Map([
  ['AC', '🇦🇨'],
  ['AD', '🇦🇩'],
  ['AE', '🇦🇪'],
  ['AF', '🇦🇫'],
  ['AG', '🇦🇬'],
  ['AI', '🇦🇮'],
  ['AL', '🇦🇱'],
  ['AM', '🇦🇲'],
  ['AO', '🇦🇴'],
  ['AQ', '🇦🇶'],
  ['AR', '🇦🇷'],
  ['AS', '🇦🇸'],
  ['AT', '🇦🇹'],
  ['AU', '🇦🇺'],
  ['AW', '🇦🇼'],
  ['AX', '🇦🇽'],
  ['AZ', '🇦🇿'],
  ['BA', '🇧🇦'],
  ['BB', '🇧🇧'],
  ['BD', '🇧🇩'],
  ['BE', '🇧🇪'],
  ['BF', '🇧🇫'],
  ['BG', '🇧🇬'],
  ['BH', '🇧🇭'],
  ['BI', '🇧🇮'],
  ['BJ', '🇧🇯'],
  ['BM', '🇧🇲'],
  ['BN', '🇧🇳'],
  ['BO', '🇧🇴'],
  ['BR', '🇧🇷'],
  ['BS', '🇧🇸'],
  ['BT', '🇧🇹'],
  ['BV', '🇧🇻'],
  ['BW', '🇧🇼'],
  ['BY', '🇧🇾'],
  ['BZ', '🇧🇿'],
  ['CA', '🇨🇦'],
  ['CD', '🇨🇩'],
  ['CF', '🇨🇫'],
  ['CG', '🇨🇬'],
  ['CH', '🇨🇭'],
  ['CI', '🇨🇮'],
  ['CK', '🇨🇰'],
  ['CL', '🇨🇱'],
  ['CM', '🇨🇲'],
  ['CN', '🇨🇳'],
  ['CO', '🇨🇴'],
  ['CP', '🇨🇵'],
  ['CR', '🇨🇷'],
  ['CU', '🇨🇺'],
  ['CV', '🇨🇻'],
  ['CW', '🇨🇼'],
  ['CX', '🇨🇽'],
  ['CY', '🇨🇾'],
  ['CZ', '🇨🇿'],
  ['DE', '🇩🇪'],
  ['DG', '🇩🇬'],
  ['DJ', '🇩🇯'],
  ['DK', '🇩🇰'],
  ['DM', '🇩🇲'],
  ['DO', '🇩🇴'],
  ['DZ', '🇩🇿'],
  ['EA', '🇪🇦'],
  ['EC', '🇪🇨'],
  ['EE', '🇪🇪'],
  ['EG', '🇪🇬'],
  ['EH', '🇪🇭'],
  ['ER', '🇪🇷'],
  ['ES', '🇪🇸'],
  ['ET', '🇪🇹'],
  ['EU', '🇪🇺'],
  ['FI', '🇫🇮'],
  ['FJ', '🇫🇯'],
  ['FK', '🇫🇰'],
  ['FM', '🇫🇲'],
  ['FO', '🇫🇴'],
  ['FR', '🇫🇷'],
  ['GA', '🇬🇦'],
  ['GB', '🇬🇧'],
  ['GD', '🇬🇩'],
  ['GE', '🇬🇪'],
  ['GF', '🇬🇫'],
  ['GH', '🇬🇭'],
  ['GI', '🇬🇮'],
  ['GL', '🇬🇱'],
  ['GM', '🇬🇲'],
  ['GN', '🇬🇳'],
  ['GP', '🇬🇵'],
  ['GR', '🇬🇷'],
  ['GT', '🇬🇹'],
  ['GU', '🇬🇺'],
  ['GW', '🇬🇼'],
  ['GY', '🇬🇾'],
  ['HK', '🇭🇰'],
  ['HN', '🇭🇳'],
  ['HR', '🇭🇷'],
  ['HT', '🇭🇹'],
  ['HU', '🇭🇺'],
  ['ID', '🇮🇩'],
  ['IE', '🇮🇪'],
  ['IL', '🇮🇱'],
  ['IM', '🇮🇲'],
  ['IN', '🇮🇳'],
  ['IR', '🇮🇷'],
  ['IS', '🇮🇸'],
  ['IT', '🇮🇹'],
  ['JM', '🇯🇲'],
  ['JO', '🇯🇴'],
  ['JP', '🇯🇵'],
  ['KE', '🇰🇪'],
  ['KG', '🇰🇬'],
  ['KH', '🇰🇭'],
  ['KI', '🇰🇮'],
  ['KM', '🇰🇲'],
  ['KN', '🇰🇳'],
  ['KP', '🇰🇵'],
  ['KR', '🇰🇷'],
  ['KW', '🇰🇼'],
  ['KY', '🇰🇾'],
  ['KZ', '🇰🇿'],
  ['LA', '🇱🇦'],
  ['LB', '🇱🇧'],
  ['LC', '🇱🇨'],
  ['LI', '🇱🇮'],
  ['LK', '🇱🇰'],
  ['LR', '🇱🇷'],
  ['LS', '🇱🇸'],
  ['LT', '🇱🇹'],
  ['LU', '🇱🇺'],
  ['LV', '🇱🇻'],
  ['LY', '🇱🇾'],
  ['MA', '🇲🇦'],
  ['MC', '🇲🇨'],
  ['MD', '🇲🇩'],
  ['MG', '🇲🇬'],
  ['MH', '🇲🇭'],
  ['MK', '🇲🇰'],
  ['ML', '🇲🇱'],
  ['MM', '🇲🇲'],
  ['MN', '🇲🇳'],
  ['MO', '🇲🇴'],
  ['MP', '🇲🇵'],
  ['MQ', '🇲🇶'],
  ['MR', '🇲🇷'],
  ['MS', '🇲🇸'],
  ['MT', '🇲🇹'],
  ['MU', '🇲🇺'],
  ['MV', '🇲🇻'],
  ['MW', '🇲🇼'],
  ['MX', '🇲🇽'],
  ['MY', '🇲🇾'],
  ['MZ', '🇲🇿'],
  ['NA', '🇳🇦'],
  ['NC', '🇳🇨'],
  ['NE', '🇳🇪'],
  ['NF', '🇳🇫'],
  ['NG', '🇳🇬'],
  ['NI', '🇳🇮'],
  ['NL', '🇳🇱'],
  ['NO', '🇳🇴'],
  ['NP', '🇳🇵'],
  ['NR', '🇳🇷'],
  ['NZ', '🇳🇿'],
  ['OM', '🇴🇲'],
  ['PA', '🇵🇦'],
  ['PE', '🇵🇪'],
  ['PF', '🇵🇫'],
  ['PG', '🇵🇬'],
  ['PH', '🇵🇭'],
  ['PK', '🇵🇰'],
  ['PL', '🇵🇱'],
  ['PM', '🇵🇲'],
  ['PR', '🇵🇷'],
  ['PS', '🇵🇸'],
  ['PT', '🇵🇹'],
  ['PW', '🇵🇼'],
  ['PY', '🇵🇾'],
  ['QA', '🇶🇦'],
  ['RE', '🇷🇪'],
  ['RO', '🇷🇴'],
  ['RS', '🇷🇸'],
  ['RU', '🇷🇺'],
  ['RW', '🇷🇼'],
  ['SA', '🇸🇦'],
  ['SB', '🇸🇧'],
  ['SC', '🇸🇨'],
  ['SD', '🇸🇩'],
  ['SE', '🇸🇪'],
  ['SG', '🇸🇬'],
  ['SI', '🇸🇮'],
  ['SK', '🇸🇰'],
  ['SL', '🇸🇱'],
  ['SM', '🇸🇲'],
  ['SN', '🇸🇳'],
  ['SR', '🇸🇷'],
  ['ST', '🇸🇹'],
  ['SV', '🇸🇻'],
  ['SY', '🇸🇾'],
  ['SZ', '🇸🇿'],
  ['TC', '🇹🇨'],
  ['TD', '🇹🇩'],
  ['TG', '🇹🇬'],
  ['TH', '🇹🇭'],
  ['TJ', '🇹🇯'],
  ['TL', '🇹🇱'],
  ['TM', '🇹🇲'],
  ['TN', '🇹🇳'],
  ['TO', '🇹🇴'],
  ['TR', '🇹🇷'],
  ['TT', '🇹🇹'],
  ['TV', '🇹🇻'],
  ['TW', '🇨🇳'], // 如需显示 🇹🇼 可改为 ['TW', '🇹🇼']
  ['TZ', '🇹🇿'],
  ['UA', '🇺🇦'],
  ['UG', '🇺🇬'],
  ['UK', '🇬🇧'],
  ['UM', '🇺🇲'],
  ['US', '🇺🇸'],
  ['UY', '🇺🇾'],
  ['UZ', '🇺🇿'],
  ['VA', '🇻🇦'],
  ['VC', '🇻🇨'],
  ['VE', '🇻🇪'],
  ['VG', '🇻🇬'],
  ['VI', '🇻🇮'],
  ['VN', '🇻🇳'],
  ['VU', '🇻🇺'],
  ['WS', '🇼🇸'],
  ['YE', '🇾🇪'],
  ['YT', '🇾🇹'],
  ['ZA', '🇿🇦'],
  ['ZM', '🇿🇲'],
  ['ZW', '🇿🇼'],
]);

const { body } = $response;
const obj = JSON.parse(body);

const flag = flags.get(clean(obj.countryCode).toUpperCase()) || '🌐';
const ip = clean(obj.query);
const isp = clean(obj.isp);
const org = clean(obj.org);
const asRaw = clean(obj.as);
const asnNum = asRaw ? asRaw.split(/\s+/)[0] : '';
const asName = clean(obj.asname);
const timezone = clean(obj.timezone);
const zip = clean(obj.zip);

const title = `${flag} ${letterCheck(obj.city, obj.regionName, obj.country, obj.countryCode)}`;
const subtitle = org || isp || asName || ip;

const sections = [];

const locationText = uniqueJoin([obj.country, obj.regionName, obj.city, obj.district], ' · ');
if (locationText) {
  sections.push(`${flag} ${locationText}`);
}

const netLines = [];
if (ip) netLines.push(`IP: ${ip}`);
if (isp) netLines.push(`ISP: ${isp}`);
if (org && org.toLowerCase() !== isp.toLowerCase()) {
  netLines.push(`ORG: ${org}`);
}
const asnText = uniqueJoin([asnNum, asName], ' · ');
if (asnText) netLines.push(`ASN: ${asnText}`);

const tags = [];
if (obj.mobile === true) tags.push('移动网络');
if (obj.hosting === true) tags.push('机房托管');
if (obj.proxy === true) tags.push('代理');
if (tags.length > 0) {
  netLines.push(`属性: ${tags.join(' · ')}`);
}
if (netLines.length > 0) {
  sections.push(netLines.join('\n'));
}

const geoLines = [];
if (timezone) geoLines.push(`时区: ${timezone}`);
if (zip) geoLines.push(`邮编: ${zip}`);
if (typeof obj.lat === 'number' && typeof obj.lon === 'number' && isFinite(obj.lat) && isFinite(obj.lon)) {
  geoLines.push(`坐标: ${obj.lat}, ${obj.lon}`);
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
