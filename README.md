# Quantumult X Geo Location Checker

基于 [ip-api.com](http://ip-api.com/) 的 Quantumult X 节点归属地与网络信息查询脚本，界面简洁紧凑，自动过滤空字段与重复信息。

## 特性

- **主界面位置栏精简展示**
  - 第一行（主标题）：旗帜 Emoji + 归属地（中文优先显示城市 → 省区 → 国家/地区；英文直接显示国家/地区）。
  - 第二行（副标题）：仅显示组织名称（`org`），接口未返回 `org` 时自动依次回退为 `isp` → `asname` → `query`（IP）。
- **节点详情弹窗分组排版**
  - 按「归属地摘要 / 网络信息 / 地理信息」三组展示，去除冗余方括号与多余空行。
  - **严格过滤空字段**：`邮编`、`ORG`、`ASN 名称`、`属性` 等字段缺失或为空时直接隐藏。
  - **自动去重**：归属地省市同名自动去重（如 `Tokyo · Tokyo` → `Tokyo`）；`ISP` 与 `ORG` 相同时不重复展示；`ASN` 编号与名称合并为一行。
  - **网络属性标识**：当 `mobile`、`hosting`、`proxy` 任意项为 `true` 时，自动展示 `属性: 移动网络 · 机房托管 · 代理`，全为 `false` 时不展示。
- **高兼容性**：同时兼容英文与 `&lang=zh-CN` 中文返回，兼容 `ip-api.com` 默认接口及任意 `fields` 位掩码。

## 配置方法

在 Quantumult X 配置文件的 `[general]` 段中添加（或替换原有 `geo_location_checker` 配置）：

```ini
[general]
geo_location_checker = http://ip-api.com/json/?fields=21753855, https://raw.githubusercontent.com/harlanho4/Quantumult-X-Geo-Location-Checker/main/geo_location_checker.js
```

### 可选参数

- **显示中文地名**：在查询地址后追加 `&lang=zh-CN`：
  ```ini
  geo_location_checker = http://ip-api.com/json/?fields=21753855&lang=zh-CN, https://raw.githubusercontent.com/harlanho4/Quantumult-X-Geo-Location-Checker/main/geo_location_checker.js
  ```
- **`fields=21753855` 包含的字段**：`status`、`message`、`country`、`countryCode`、`region`、`regionName`、`city`、`district`、`zip`、`lat`、`lon`、`timezone`、`isp`、`org`、`as`、`asname`、`mobile`、`proxy`、`hosting`、`query`。按需精简掩码时，未返回的字段会自动隐藏。
- **旗帜显示说明**：默认将 `TW` 映射为 `🇨🇳`，如需显示为 `🇹🇼`，删除 `geo_location_checker.js` 中对应的判断行即可。

## 效果示例

**主界面位置栏**

```text
🇺🇸 United States
★ NIS US Network (Fremont)
```

**节点详情弹窗**

```text
Download-01
🇺🇸 United States · New York · Syracuse · Eastside

IP: 134.195.101.85
ISP: Black Mesa Corporation
ORG: NIS US Network (Fremont)
ASN: AS46997 · NATOLAB

时区: America/New_York
邮编: 13210
坐标: 43.0421, -76.135
```

当节点命中机房托管或代理标记时，网络信息组会自动追加属性行：

```text
Japan-Tokyo-02
🇯🇵 Japan · Tokyo

IP: 45.76.123.45
ISP: The Constant Company, LLC
ORG: Vultr Holdings, LLC
ASN: AS20473 · AS-CHOOPA
属性: 机房托管 · 代理

时区: Asia/Tokyo
坐标: 35.6895, 139.6917
```

## License

[MIT](./LICENSE)
