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
	dialog: {
		welcome: "欢迎来到 Amoris 的小屋～", // 欢迎词
		touch: [
			"诶？摸我干嘛啦",
			"别戳了别戳了",
			"变态！",
			"再戳我要生气了哦",
		], // 触摸提示
		home: "点这里就能回首页啦", // 首页提示
		skin: ["想看我换身衣服吗？", "这身好看吗～"], // 换装提示
		close: "拜拜，下次再来玩呀～", // 关闭提示
		link: "https://amoris.top/about/", // 关于链接
	},
};
