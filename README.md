# Quantumult X Geo Location Checker

通过 ip-api.com 查询当前出口 IP，在 Quantumult X 中显示归属地和网络信息。

## 配置

将以下一行加入配置文件的 `[general]` 段。已有 `geo_location_checker` 时，替换原配置行。

```ini
geo_location_checker = http://ip-api.com/json/?fields=21753855&lang=zh-CN, https://raw.githubusercontent.com/harlanho4/Quantumult-X-Geo-Location-Checker/main/geo_location_checker.js
```

保留 `&lang=zh-CN` 可请求中文地名，删除该参数可使用默认语言。

## 显示内容

- **主标题**优先显示中文城市名，其次是中文省区名。英文地名优先显示国家或地区。
- **副标题**优先显示组织名称，缺失时依次使用 ISP、自治系统名称和 IP 地址。
- **详情**按接口返回字段展示归属地、IP、ISP、组织、ASN、网络属性、时区、邮编和坐标。

示例使用 HTTP 向 ip-api.com 发起查询，查询内容和响应以明文传输。
