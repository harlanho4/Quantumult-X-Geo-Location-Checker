# Quantumult X Geo Location Checker

通过 ip-api.com 或 ipwho.is 查询当前出口 IP，在 Quantumult X 中显示归属地和网络信息。

## 配置

将以下一行加入配置文件的 `[general]` 段。已有 `geo_location_checker` 时，替换原配置行。

```ini
geo_location_checker = http://ip-api.com/json/?fields=21753855&lang=zh-CN, https://raw.githubusercontent.com/harlanho4/Quantumult-X-Geo-Location-Checker/main/geo_location_checker.js
```

保留 `&lang=zh-CN` 可请求中文地名，删除该参数可使用默认语言。

## 备用配置与排查

若原接口超时或返回 HTTP 429，可将整行替换为以下配置。该配置通过 HTTPS 向 ipwho.is 查询节点出口 IP，使用固定版本脚本，后续更新需替换脚本链接。两个接口只选一行。

```ini
geo_location_checker = https://ipwho.is/?lang=zh-CN, https://raw.githubusercontent.com/harlanho4/Quantumult-X-Geo-Location-Checker/e78a0c980694f066515a3a25e516959c3d683ac3/geo_location_checker.js
```

若仍出现“无法获取节点相关信息”，请分别检查脚本链接能否显示 JavaScript 源码，以及经目标节点访问查询地址能否返回包含 IP 的 JSON。脚本只在收到响应并被客户端执行时才能给出具体提示。

## 显示内容

- **主标题**优先显示中文城市名，其次是中文省区名。英文地名优先显示国家或地区。
- **副标题**优先显示组织名称，缺失时依次使用 ISP、自治系统名称和 IP 地址。
- **详情**按接口返回字段展示归属地、IP、ISP、组织、ASN、网络属性、时区、邮编和坐标。

首个示例使用 HTTP 向 ip-api.com 发起查询，查询内容和响应以明文传输。
