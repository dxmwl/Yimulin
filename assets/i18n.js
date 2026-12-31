(function () {
  "use strict";

  var dict = {
    zh: {
      title: "一木林 — 多功能电子工具箱",
      description: "一木林把证件照、水印相机、图片处理、文字转换和日常计算收进一个应用。支持 iPhone、iPad、Android、鸿蒙和 macOS。",
      brand: "一木林",
      navTools: "工具",
      navDownload: "下载",
      navPrivacy: "隐私与支持",
      navHome: "返回首页",
      langSwitch: "EN",
      iconAlt: "一木林图标",
      tagline: "你想要的这里都有",
      heroSub: "证件照、水印相机、图片处理、文字转换和日常计算，装一个应用就够。",
      ctaIos: "App Store 下载",
      ctaAndroid: "Android 下载",
      shotNote: "以下画面来自应用商店截图，界面以实际版本为准。",
      toolboxKicker: "01 · 工具箱",
      toolboxTitle: "一百多个工具，搜一下就能打开。",
      toolboxLede: "文字、图片、设备、日常和效率工具按分类排好。常用的可以收藏，最近打开的也会留在手边。",
      toolboxAlt: "一木林工具箱首页，可搜索一百多个功能",
      toolboxCap: "工具箱首页：搜索、最近打开和分类列表",
      toolboxStepsTitle: "打开就能用",
      toolboxStep1: "首页按分类浏览，或直接搜索工具名；",
      toolboxStep2: "点进证件照、水印相机、时间屏幕等常用功能；",
      toolboxStep3: "把常用工具加到收藏，下次从收藏页打开。",
      toolboxChip1: "分类清晰",
      toolboxChip2: "搜索直达",
      toolboxChip3: "常用可收藏",
      idKicker: "02 · 证件照",
      idTitle: "一寸二寸，换底色就能出图。",
      idLede: "拍照或从相册导入后，可换白、蓝、红、灰等底色，再裁剪生成证件照，也能导出冲印排版。",
      idAlt: "证件照页面，可选择底色并预览蓝底照片",
      idCap: "选择底色后预览，并可保存证件照或排版图",
      idStepsTitle: "从选图到保存",
      idStep1: "进入证件照，选择规格或自定义尺寸；",
      idStep2: "导入照片，按需替换底色；",
      idStep3: "预览确认后保存证件照，或生成排版图。",
      idChip1: "多种底色",
      idChip2: "批量出图",
      idChip3: "高清冲印排版",
      wmKicker: "03 · 水印相机",
      wmTitle: "拍下来，时间和地点一起留下。",
      wmLede: "拍照时在左下角写入时间、日期、地点和经纬度，方便现场记录。成片保存到相册「一木林」。",
      wmAlt: "水印相机取景画面，左下角显示时间和经纬度",
      wmCap: "取景时即可看到时间、地点和经纬度水印",
      wmStepsTitle: "现场留一张带水印的照片",
      wmStep1: "打开水印相机，对准要拍的画面；",
      wmStep2: "确认左下角的时间、地点和坐标；",
      wmStep3: "按下快门，照片保存到相册。",
      wmChip1: "时间地点",
      wmChip2: "经纬度",
      wmChip3: "保存到相册",
      collageKicker: "04 · 照片拼图",
      collageTitle: "几张照片，排成一张就够发。",
      collageLede: "选好版式后把照片放进格子，拖动调整位置，双指或滑杆缩放。项目可以保存，之后继续编辑。",
      collageAlt: "周末旅行拼图编辑页，展示山景、海岸和日常照片",
      collageCap: "选模板、放入照片，再调整间距和比例",
      collageStepsTitle: "拼完还能继续改",
      collageStep1: "进入多格拼图，选一个模板；",
      collageStep2: "点格子拍照或从相册放入图片；",
      collageStep3: "调整位置和大小后导出成品。",
      collageChip1: "多种版式",
      collageChip2: "拖动缩放",
      collageChip3: "项目可续编",
      ocrKicker: "05 · 图片文字提取",
      ocrTitle: "照片里的字，提出来就能复制。",
      ocrLede: "拍照或从相册选图，识别图中的中英文。结果可复制，也可导出文本。识别在本机完成。",
      ocrAlt: "图片文字提取页面，展示识别出的诗文结果",
      ocrCap: "选图识别后，可复制或导出文本",
      ocrStepsTitle: "从图片到可编辑文字",
      ocrStep1: "打开图片文字提取，拍照或选择相册图片；",
      ocrStep2: "点「提取文字」，等待本机识别完成；",
      ocrStep3: "复制结果，或导出成文本。",
      ocrChip1: "中英文识别",
      ocrChip2: "批量识别",
      ocrChip3: "复制或导出",
      timeKicker: "06 · 时间屏幕",
      timeTitle: "把时间放大，放在桌边也好看。",
      timeLede: "提供翻页时钟等多种样式，横屏竖屏都能用。选好样式后可全屏显示，适合当作桌面时钟。",
      timeAlt: "时间屏幕样式列表，包含白色翻页、黑色翻页和霓虹赛博",
      timeCap: "多种时钟样式，列表里就能预览横竖屏效果",
      timeStepsTitle: "选一个样式再进入全屏",
      timeStep1: "打开时间屏幕，浏览可用样式；",
      timeStep2: "查看横屏和竖屏预览；",
      timeStep3: "进入全屏，当作桌面时钟使用。",
      timeChip1: "多种样式",
      timeChip2: "横竖屏适配",
      timeChip3: "列表内预览",
      toolsKicker: "07 · 更多分类",
      toolsTitle: "日常会用到的，尽量收在一起。",
      toolsLede: "除了上面这些，还有文字转换、图片处理、测量计算和效率工具。具体名单以应用内工具箱为准。",
      textTools: "文字工具",
      textToolsDesc: "中文转拼音、简繁转换、字数统计、文本对比、手持弹幕和提词器。",
      imageTools: "图片与文件",
      imageToolsDesc: "压缩、裁剪、格式转换、隐私打码、PDF 处理和 ZIP 打包解压。",
      deviceTools: "设备测量",
      deviceToolsDesc: "指南针、水平仪、尺子、分贝仪、放大镜、海拔天气和设备信息。",
      dailyTools: "日常计算",
      dailyToolsDesc: "计算器、单位换算、汇率、日期间隔、亲戚称呼、世界时钟和农历。",
      productivityTools: "效率记录",
      productivityToolsDesc: "待办清单、番茄钟、习惯打卡、时光沙漏，以及桌面小组件。",
      securityTools: "密码与编码",
      securityToolsDesc: "密码保险箱、密码生成，以及 Base64、哈希、JSON 和时间戳等编码工具。",
      platformsKicker: "08 · 多端使用",
      platformsTitle: "手机、平板和电脑，都能打开常用工具。",
      platformsLede: "iPhone 和 iPad 可从 App Store 安装。Android 可通过应用宝获取。鸿蒙和 macOS 也提供主要工具。",
      iosTitle: "iPhone / iPad",
      iosDesc: "支持桌面小组件，把时光沙漏、习惯打卡和待办放到主屏幕。",
      androidTitle: "Android / 鸿蒙",
      androidDesc: "覆盖常用图片、设备和日常工具。部分手机专属能力以设备支持为准。",
      macTitle: "macOS",
      macDesc: "桌面版提供侧栏分类和搜索，适合在电脑上处理文字、图片和文件。",
      privacyKicker: "使用前可以先看这些",
      privacyTitle: "常用数据，尽量留在本机。",
      privacyLede: "密码保险箱、便签、待办和文本加密保存在本机。证件照和图片处理尽量在本地完成。相机、相册和定位只在打开对应功能时申请。",
      localTitle: "本地优先",
      localDesc: "密码保险箱数据仅在本机加密存储，不会上传到服务器。主密码遗失后，已存内容无法找回。",
      permissionTitle: "按需授权",
      permissionDesc: "相机用于证件照、水印拍摄和扫码；相册用于选图和保存；定位用于水印地点、海拔天气等信息。",
      freeTitle: "工具可免费使用",
      freeDesc: "全部工具仍可免费使用。部分版本提供会员，用于关闭首页广告，具体以应用内说明为准。",
      privacyMore: "查看隐私说明与联系方式 →",
      footPrivacy: "隐私与支持",
      footPolicy: "隐私政策",
      footAgreement: "用户协议",
      footStore: "App Store",
      footAndroid: "应用宝",
      footPgyer: "蒲公英",
      footWechat: "客服微信：dxmcpjl。工作日一般会在 1–2 个工作日内回复。",
      footNote: "一木林是一款多功能电子工具箱。页面截图来自应用商店素材，实际功能以安装版本为准。",
      privacyPageTitle: "隐私与支持 — 一木林",
      privacyPageDesc: "一木林的隐私说明、常见问题、客服微信和官方政策链接。",
      privacyHeading: "隐私与支持",
      privacyUpdated: "说明根据应用内配置与现有支持页整理，完整条款以官方文本为准。",
      privacyLead: "一木林是多功能工具箱。密码保险箱、便签、待办等数据保存在本机；相机、相册和定位只在使用对应功能时申请。完整约定请阅读官方隐私政策和用户协议。",
      officialTitle: "官方文本",
      supportCenter: "技术支持与帮助中心",
      faqTitle: "常见问题",
      faq1: "一木林是什么？一款多功能电子工具箱，包含文字、图片、日常、设备和效率等工具。工具可免费使用，不强制登录。",
      faq2: "密码保险箱的数据存在哪里？仅在本机加密存储，不会上传到服务器。请妥善保管主密码；主密码遗失后，已存内容无法找回。",
      faq3: "为什么会申请相机、相册或定位？仅在使用对应功能时申请。相机用于证件照、水印拍摄、扫码和放大镜等；相册用于选图处理和保存；定位用于海拔天气、水印地点等信息。可在系统设置中关闭权限。",
      faq4: "如何注销账号？登录后进入「我的」→「注销账号」，按提示完成即可删除账号及相关个人信息。",
      faq5: "iOS 如何开通会员？请以当前应用内说明为准。全部工具仍可免费使用。若账号已在其他端开通会员，可在「我的」中查看状态。",
      contactTitle: "联系我们",
      contactBody: "功能建议、登录或支付问题，可在应用内「我的」→「意见反馈」提交，或添加客服微信 dxmcpjl。工作日一般会在 1–2 个工作日内回复。",
      icpLabel: "备案号：",
      backHome: "← 返回首页"
    },
    en: {
      title: "Yimulin — All-in-one toolbox",
      description: "Yimulin brings ID photos, a watermark camera, image tools, text conversion, and everyday calculations into one app. Available on iPhone, iPad, Android, HarmonyOS, and macOS.",
      brand: "Yimulin",
      navTools: "Tools",
      navDownload: "Download",
      navPrivacy: "Support",
      navHome: "Back to home",
      langSwitch: "中文",
      iconAlt: "Yimulin icon",
      tagline: "Everything you need, all in one place",
      heroSub: "ID photos, a watermark camera, image tools, text conversion, and everyday calculations — one app is enough.",
      ctaIos: "Download on the App Store",
      ctaAndroid: "Download for Android",
      shotNote: "The screens below are store screenshots. The installed app is the source of truth.",
      toolboxKicker: "01 · Toolbox",
      toolboxTitle: "More than a hundred tools, one search away.",
      toolboxLede: "Text, image, device, everyday, and productivity tools are grouped by category. Favorites and recently opened tools stay close at hand.",
      toolboxAlt: "Yimulin toolbox home, with search across more than a hundred tools",
      toolboxCap: "Toolbox home: search, recently opened, and categories",
      toolboxStepsTitle: "Open it and start",
      toolboxStep1: "Browse by category, or search for a tool by name.",
      toolboxStep2: "Open ID Photo Maker, Watermark Camera, Time Screen, and other frequent tools.",
      toolboxStep3: "Favorite a tool and open it later from Favorites.",
      toolboxChip1: "Clear categories",
      toolboxChip2: "Search to open",
      toolboxChip3: "Save favorites",
      idKicker: "02 · ID Photo Maker",
      idTitle: "One-inch and two-inch photos, ready after a background change.",
      idLede: "Take a photo or import one from the library, switch to a white, blue, red, gray, or other background, then crop and export. A print sheet is also available.",
      idAlt: "ID Photo Maker with a background color selected and a blue-background preview",
      idCap: "Preview the background, then save the ID photo or a print sheet",
      idStepsTitle: "From photo to save",
      idStep1: "Open ID Photo Maker and choose a size, or set a custom size.",
      idStep2: "Import a photo and replace the background if needed.",
      idStep3: "Check the preview, then save the ID photo or a print sheet.",
      idChip1: "Multiple backgrounds",
      idChip2: "Batch photos",
      idChip3: "HD print sheet",
      wmKicker: "03 · Watermark Camera",
      wmTitle: "Take the photo, and keep the time and place with it.",
      wmLede: "The camera stamps the time, date, location, and coordinates in the lower-left corner. Photos are saved to the Yimulin album.",
      wmAlt: "Watermark Camera viewfinder with time and coordinates in the lower-left corner",
      wmCap: "Time, location, and coordinates are visible before you shoot",
      wmStepsTitle: "Keep a stamped photo from the scene",
      wmStep1: "Open Watermark Camera and frame the shot.",
      wmStep2: "Check the time, location, and coordinates in the lower-left corner.",
      wmStep3: "Press the shutter. The photo is saved to the album.",
      wmChip1: "Time and place",
      wmChip2: "Coordinates",
      wmChip3: "Saved to album",
      collageKicker: "04 · Photo Collage",
      collageTitle: "A few photos, arranged into one image.",
      collageLede: "Choose a layout, place photos in the cells, drag to reposition, and pinch or use the slider to zoom. Projects can be saved and edited later.",
      collageAlt: "Weekend Trip collage editor with mountain, coast, and everyday photos",
      collageCap: "Choose a template, place photos, then adjust spacing and ratio",
      collageStepsTitle: "Keep editing after the collage is made",
      collageStep1: "Open Photo Collage and choose a template.",
      collageStep2: "Tap a cell to take a photo or choose one from the library.",
      collageStep3: "Adjust position and size, then export the result.",
      collageChip1: "Multiple layouts",
      collageChip2: "Drag and zoom",
      collageChip3: "Resume a project",
      ocrKicker: "05 · Image to Text",
      ocrTitle: "Pull the words out of a photo and copy them.",
      ocrLede: "Take a photo or choose one from the library to recognize Chinese and English. Copy the result or export it as text. Recognition runs on the device.",
      ocrAlt: "Image to Text page showing recognized text",
      ocrCap: "After recognition, copy the text or export it",
      ocrStepsTitle: "From image to editable text",
      ocrStep1: "Open Image to Text, then take a photo or choose one from the library.",
      ocrStep2: "Tap Recognize Text and wait for on-device recognition to finish.",
      ocrStep3: "Copy the result, or export it as text.",
      ocrChip1: "Chinese and English",
      ocrChip2: "Batch recognize",
      ocrChip3: "Copy or export",
      timeKicker: "06 · Time Screen",
      timeTitle: "Make the time large enough to sit on a desk.",
      timeLede: "Flip clock and other styles work in landscape and portrait. After choosing a style, open it full screen as a desk clock.",
      timeAlt: "Time Screen style list with white flip, black flip, and neon cyber clocks",
      timeCap: "Preview landscape and portrait clock styles in the list",
      timeStepsTitle: "Choose a style, then go full screen",
      timeStep1: "Open Time Screen and browse the available styles.",
      timeStep2: "Check the landscape and portrait previews.",
      timeStep3: "Open full screen and use it as a desk clock.",
      timeChip1: "Multiple styles",
      timeChip2: "Landscape and portrait",
      timeChip3: "Preview in the list",
      toolsKicker: "07 · More categories",
      toolsTitle: "Everyday tools, kept together.",
      toolsLede: "Besides the tools above, there are text converters, image tools, measurement, calculation, and productivity tools. The in-app toolbox is the source of truth.",
      textTools: "Text tools",
      textToolsDesc: "Chinese to Pinyin, Simplified and Traditional Chinese, word count, text comparison, LED banner, and teleprompter.",
      imageTools: "Images and files",
      imageToolsDesc: "Compress, crop, convert formats, redact private details, handle PDFs, and pack or unpack ZIP files.",
      deviceTools: "Device tools",
      deviceToolsDesc: "Compass, spirit level, ruler, sound level meter, magnifier, altitude and weather, and device info.",
      dailyTools: "Everyday calculation",
      dailyToolsDesc: "Calculator, unit conversion, currency converter, date interval, Chinese kinship terms, world clock, and lunar calendar.",
      productivityTools: "Productivity",
      productivityToolsDesc: "To-Do List, Pomodoro Timer, Habit Tracker, Life Hourglass, and Home Screen widgets.",
      securityTools: "Passwords and encoding",
      securityToolsDesc: "Password Vault, Password Generator, and encoding tools for Base64, hashes, JSON, and timestamps.",
      platformsKicker: "08 · Across devices",
      platformsTitle: "Phone, tablet, and computer can all open the common tools.",
      platformsLede: "iPhone and iPad install from the App Store. Android is available from Tencent MyApp. HarmonyOS and macOS also provide the main tools.",
      iosTitle: "iPhone / iPad",
      iosDesc: "Home Screen widgets can show Life Hourglass, Habit Tracker, and to-dos.",
      androidTitle: "Android / HarmonyOS",
      androidDesc: "Covers common image, device, and everyday tools. Phone-only features depend on the device.",
      macTitle: "macOS",
      macDesc: "The desktop app adds a sidebar and search, which suits text, image, and file work on a computer.",
      privacyKicker: "Worth reading before you start",
      privacyTitle: "Everyday data stays on the device whenever possible.",
      privacyLede: "Password Vault, notes, to-dos, and encrypted text stay on the device. ID photos and image tools run locally whenever possible. Camera, photo library, and location are requested only when you open the matching feature.",
      localTitle: "On-device first",
      localDesc: "Password Vault data is encrypted and stored only on the device. It is not uploaded to a server. If the master password is lost, saved items cannot be recovered.",
      permissionTitle: "Permissions when needed",
      permissionDesc: "The camera is used for ID photos, watermark shots, and scanning. The photo library is used to choose and save images. Location is used for watermark places, altitude, and weather.",
      freeTitle: "Tools stay free to use",
      freeDesc: "All tools remain free. Some versions offer membership to remove home-screen ads. The in-app description is the source of truth.",
      privacyMore: "Read privacy notes and contact details →",
      footPrivacy: "Privacy & Support",
      footPolicy: "Privacy Policy",
      footAgreement: "User Agreement",
      footStore: "App Store",
      footAndroid: "Tencent MyApp",
      footPgyer: "Pgyer",
      footWechat: "Support WeChat: dxmcpjl. Replies usually arrive within 1–2 business days.",
      footNote: "Yimulin is an all-in-one toolbox. Page screenshots come from store assets. Features depend on the installed version.",
      privacyPageTitle: "Privacy & Support — Yimulin",
      privacyPageDesc: "Yimulin privacy notes, frequently asked questions, support WeChat, and links to the official policies.",
      privacyHeading: "Privacy & Support",
      privacyUpdated: "This page follows the in-app settings and the existing support page. The official texts are authoritative.",
      privacyLead: "Yimulin is an all-in-one toolbox. Password Vault, notes, and to-dos stay on the device. Camera, photo library, and location are requested only when you use the matching feature. Read the official Privacy Policy and User Agreement for the full terms.",
      officialTitle: "Official texts",
      supportCenter: "Support and help center",
      faqTitle: "Frequently asked questions",
      faq1: "What is Yimulin? An all-in-one toolbox with text, image, everyday, device, and productivity tools. The tools are free and do not require sign-in.",
      faq2: "Where is Password Vault data stored? It is encrypted and stored only on the device, and it is not uploaded to a server. Keep the master password safe. If it is lost, saved items cannot be recovered.",
      faq3: "Why does the app ask for camera, photo library, or location? Only when you use the matching feature. The camera is used for ID photos, watermark shots, scanning, and the magnifier. The photo library is used to choose and save images. Location is used for altitude, weather, and watermark places. You can turn permissions off in system settings.",
      faq4: "How do I delete an account? After signing in, open Me, then Delete Account, and follow the prompts to delete the account and related personal information.",
      faq5: "How do I start membership on iOS? Follow the current in-app instructions. All tools remain free. If membership was started on another device, you can check the status in Me.",
      contactTitle: "Contact us",
      contactBody: "For feature suggestions, sign-in, or payment questions, send feedback from Me in the app, or add support WeChat dxmcpjl. Replies usually arrive within 1–2 business days.",
      icpLabel: "ICP filing: ",
      backHome: "← Back to home"
    }
  };

  function readLang() {
    var query = new URLSearchParams(window.location.search).get("lang");
    if (query === "en" || query === "zh") return query;
    try {
      var saved = window.localStorage.getItem("yimulin-lang");
      if (saved === "en" || saved === "zh") return saved;
    } catch (err) {}
    return (navigator.language || "").toLowerCase().indexOf("en") === 0 ? "en" : "zh";
  }

  function apply(lang) {
    var copy = dict[lang] || dict.zh;
    document.documentElement.lang = lang === "en" ? "en" : "zh-Hans";
    document.documentElement.setAttribute("data-lang", lang);
    document.title = document.body.getAttribute("data-page") === "privacy" ? copy.privacyPageTitle : copy.title;
    var meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute("content", document.body.getAttribute("data-page") === "privacy" ? copy.privacyPageDesc : copy.description);

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      if (copy[key]) el.textContent = copy[key];
    });
    document.querySelectorAll("[data-i18n-alt]").forEach(function (el) {
      var key = el.getAttribute("data-i18n-alt");
      if (copy[key]) el.setAttribute("alt", copy[key]);
    });
    document.querySelectorAll("[data-shot]").forEach(function (el) {
      var shot = el.getAttribute("data-shot");
      el.setAttribute("src", lang === "en" ? "assets/shots/en/" + shot + ".jpg" : "assets/shots/" + shot + ".jpg");
    });

    var toggle = document.getElementById("lang-toggle");
    if (toggle) {
      toggle.textContent = copy.langSwitch;
      toggle.setAttribute("aria-label", lang === "en" ? "切换到中文" : "Switch to English");
    }

    document.querySelectorAll("a[data-keep-lang]").forEach(function (link) {
      var href = link.getAttribute("data-href") || link.getAttribute("href");
      link.setAttribute("data-href", href);
      var url = new URL(href, window.location.href);
      url.searchParams.set("lang", lang);
      var file = url.pathname.endsWith("/") ? "./" : url.pathname.split("/").pop();
      link.setAttribute("href", file + url.search + url.hash);
    });

    document.documentElement.classList.add("i18n-ready");
    try { window.localStorage.setItem("yimulin-lang", lang); } catch (err) {}
  }

  function setLang(lang) {
    var url = new URL(window.location.href);
    url.searchParams.set("lang", lang);
    window.history.replaceState({}, "", url.pathname + url.search + url.hash);
    apply(lang);
  }

  window.YimulinI18n = { apply: apply, setLang: setLang, readLang: readLang };

  document.addEventListener("DOMContentLoaded", function () {
    apply(readLang());
    var toggle = document.getElementById("lang-toggle");
    if (!toggle) return;
    toggle.addEventListener("click", function () {
      setLang(document.documentElement.getAttribute("data-lang") === "en" ? "zh" : "en");
    });
  });
})();
