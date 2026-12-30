// 设备数据配置文件

export interface Device {
	name: string;
	image: string;
	specs: string;
	description: string;
	link: string;
}

// 设备类别类型，支持品牌和自定义类别
export type DeviceCategory = Record<string, Device[]> & {
	自定义?: Device[];
};

export const devicesData: DeviceCategory = {
	手机: [
		{
			name: "Redmi K80 至尊版",
			image: "",
			specs: "天玑 9400+ / 6.83″ 1.5K 144Hz",
			description:
				"主力机，看番、刷 B 站、追消息都靠它。",
			link: "https://www.mi.com/redmik80ultra",
		},
	],
	电脑: [
		{
			name: "机械革命 极光 X Pro",
			image: "/images/device/mechrevo-jiguang-x-pro.webp",
			specs: "16″ 2.5K 高刷 / 酷睿 HX + RTX 独显",
			description:
				"写代码、跑 ComfyUI 出图、训练 LoRA 和交深度学习作业都在这台机器上。",
			link: "https://www.mechrevo.com/",
		},
	],
};
