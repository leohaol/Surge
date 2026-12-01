
/*******************************
 * Surge Smart DNS
 *
 * 国内域名：
 *   AliDNS + DNSPod
 *
 * 国外域名：
 *   Cloudflare DNS + 谷歌
 *
 * 其他域名：
 *   Surge 默认 DNS
 
 配置方式：
 
[Script]
dns-smart = type=dns,script-path=dns-smart.js,engine=jsc,timeout=5

[Host]
*.lan = server:system
*.local = server:system
 [Script]
 dns-smart = type=dns,script-path=dns-smart.js,engine=jsc,timeout=5

[Host]

* = script:dns-smart
 *******************************/

// 统一域名格式
var domain = ($domain || "").toLowerCase();

// 国内域名列表
var chinaDomains = [
  // 中国常用域名
  "cn",
  "中国",

  // 搜索与门户
  "baidu.com",
  "sogou.com",
  "so.com",
  "qq.com",
  "163.com",
  "126.com",
  "sina.com.cn",
  "sohu.com",

  // 电商
  "taobao.com",
  "tmall.com",
  "jd.com",
  "1688.com",
  "pinduoduo.com",
  "vip.com",

  // 视频与社交
  "bilibili.com",
  "iqiyi.com",
  "youku.com",
  "douyin.com",
  "xiaohongshu.com",
  "weibo.com",
  "weixin.qq.com",
  "qpic.cn",
  "gtimg.com",

  // 科技与云服务
  "aliyun.com",
  "alibabacloud.com",
  "tencent.com",
  "cloud.tencent.com",
  "myqcloud.com",
  "huawei.com",
  "hicloud.com",
  "mi.com",
  "xiaomi.com",
  "bytedance.com",

  // 开发与其他
  "gitee.com",
  "oschina.net",
  "cnblogs.com",
  "csdn.net"
];

// 国外域名列表
var foreignDomains = [
  // 搜索与科技
  "google.com",
  "googleapis.com",
  "gstatic.com",
  "github.com",
  "githubusercontent.com",
  "microsoft.com",
  "windows.com",
  "apple.com",
  "icloud.com",

  // AI 服务
  "openai.com",
  "chatgpt.com",
  "anthropic.com",
  "claude.ai",

  // 社交与视频
  "youtube.com",
  "youtu.be",
  "twitter.com",
  "x.com",
  "facebook.com",
  "instagram.com",
  "reddit.com",
  "telegram.org",

  // 云与开发
  "cloudflare.com",
  "amazon.com",
  "amazonaws.com",
  "netflix.com",
  "discord.com",
  "npmjs.org",
  "docker.com"
];

// 判断域名是否属于某个后缀
function matchDomain(domain, list) {
  return list.some(function(item) {
    return domain === item ||
      domain.endsWith("." + item);
  });
}

// 国内域名：阿里 + 腾讯
if (matchDomain(domain, chinaDomains)) {

  $done({
    servers: [
      "223.5.5.5",
      "119.29.29.29"
    ]
  });

// 国外域名：Cloudflare
} else if (matchDomain(domain, foreignDomains)) {

  $done({
    servers: [
      "1.1.1.1",
      "8.8.8.8"
    ]
  });

// 其他域名：Surge 默认 DNS
} else {

  $done({});
}
