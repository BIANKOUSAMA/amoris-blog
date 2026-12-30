import type { PioConfig } from "../types/config";

// Pio 看板娘配置
export const pioConfig: PioConfig = {
	enable: true, // 启用看板娘
	models: ["/pio/models/AMORIS/miaolive2d1.model3.json"], // 默认模型路径
	position: "left", // 模型位置
	width: 280, // 默认宽度
	height: 250, // 默认高度
	mode: "draggable", // 默认为可拖拽模式
	hiddenOnMobile: true, // 默认在移动设备上隐藏
	hideAboutMenu: false, // 隐藏内置 About 菜单按钮
	menus: {
		items: [
			{ icon: "mdi:emoticon-happy-outline", label: "换个表情", action: "expression" },
			{ icon: "mdi:bed", label: "让她休眠", action: "sleep" },
		],
	},
	// 台词与表情联动：点一下看板娘随机说一句，并同步切换成这句对应的表情
	// expression 必须与 miaolive2d1.model3.json 里 Expressions 的 Name 完全一致
	expressionLines: [
		{
			expression: "微笑",
			lines: [
				"欢迎来小屋坐坐，随便逛逛～",
				"今天也在好好写代码，值得夸一下喵",
				"空你几喵姆喵姆~",
			],
		},
		{
			expression: "害羞",
			lines: [
				"诶…别一直盯着我看啦…",
				"夸、夸我的话，我会不好意思的…",
				"别戳了别戳了",
			],
		},
		{
			expression: "猫眼",
			lines: [
				"哦？又在偷偷看哪儿呢～",
				"这个眼神…好像有点危险喵？",
				"变态！",
				"再戳我要生气了哦",
			],
		},
		{
			expression: "惊讶",
			lines: [
				"欸？！你什么时候来的！",
				"哇…这个 bug 怎么自己好了？！",
				"诶？摸我干嘛啦",
			],
		},
	],
	speech: {
		enable: true, // 点击看板娘是否说话
		duration: 3600, // 气泡停留时长（毫秒）
	},
	dialog: {
		welcome: "欢迎来到 Amoris 的小屋～", // 欢迎词（加载完成后显示）
		home: "点这里就能回首页啦", // 首页提示
		skin: ["想看我换身衣服吗？", "这身好看吗～"], // 换装提示
		close: "拜拜，下次再来玩呀～", // 关闭提示
		link: "https://amoris.top/about/", // 关于链接
	},
};
