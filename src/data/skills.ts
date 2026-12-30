// 技能数据配置文件
// 用于「技能」页展示，内容按本人真实课程与项目整理

export interface Skill {
	id: string;
	name: string;
	description: string;
	icon: string; // Iconify icon name
	category: "frontend" | "backend" | "database" | "tools" | "other";
	level: "beginner" | "intermediate" | "advanced" | "expert";
	experience: {
		years: number;
		months: number;
	};
	projects?: string[]; // Related project IDs
	certifications?: string[];
	color?: string; // Skill card theme color
}

export const skillsData: Skill[] = [
	// ---------------- 前端 ----------------
	{
		id: "vue",
		name: "Vue 3",
		description:
			"组件化与 Composition API、vue-router 路由（含 hash 模式）、Pinia 状态管理、Element Plus 组件库；独立做完「锐选数码商城」的列表、详情、购物车、收藏与对比。",
		icon: "logos:vue",
		category: "frontend",
		level: "intermediate",
		experience: { years: 1, months: 2 },
		projects: ["digital-mall"],
		color: "#41B883",
	},
	{
		id: "javascript",
		name: "JavaScript",
		description:
			"ES6+ 语法、数组与对象操作、异步与 Promise、DOM 事件、localStorage 本地存储；博客里的公告 24 小时记忆、看板娘点击换台词都是手写 JS。",
		icon: "logos:javascript",
		category: "frontend",
		level: "intermediate",
		experience: { years: 1, months: 6 },
		color: "#F7DF1E",
	},
	{
		id: "html-css",
		name: "HTML / CSS",
		description:
			"语义化标签、Flex 与 Grid 布局、响应式断点、渐变与过渡动画；课程做过购物车静态页、待办事项、后台管理页等练习，博客的样式也是自己一项项调的。",
		icon: "logos:html-5",
		category: "frontend",
		level: "intermediate",
		experience: { years: 1, months: 8 },
		color: "#E34F26",
	},
	{
		id: "vite",
		name: "Vite 构建",
		description:
			"dev 与 build 流程、base 相对路径打包、把构建产物放到静态托管；商城就是用 --base ./ 重新打包后挂到子目录的。",
		icon: "logos:vitejs",
		category: "frontend",
		level: "beginner",
		experience: { years: 0, months: 8 },
		projects: ["digital-mall"],
		color: "#646CFF",
	},

	// ---------------- 后端 ----------------
	{
		id: "python",
		name: "Python",
		description:
			"面向对象、文件与数据处理脚本、虚拟环境与 pip 依赖管理；写过银行管理系统、AI 校园网 Web、电商订单数据清洗等课程作业。",
		icon: "logos:python",
		category: "backend",
		level: "intermediate",
		experience: { years: 2, months: 2 },
		color: "#3776AB",
	},
	{
		id: "flask",
		name: "Flask / Jinja2",
		description:
			"路由与请求响应、Jinja2 模板继承与过滤器、表单提交、蓝图分层、用 pymysql 连 MySQL；大二电商框架课按章节做了完整小站。",
		icon: "logos:flask",
		category: "backend",
		level: "intermediate",
		experience: { years: 1, months: 0 },
		color: "#000000",
	},

	// ---------------- 数据库 ----------------
	{
		id: "mysql",
		name: "MySQL / SQL",
		description:
			"建表与约束、多表连接、子查询、视图、聚合统计、索引与日常管理；课上完成 7 组 SQL 专题练习，并设计过 eshop 商城库。",
		icon: "logos:mysql",
		category: "database",
		level: "intermediate",
		experience: { years: 1, months: 6 },
		color: "#4479A1",
	},
	{
		id: "hive",
		name: "Hive / Hadoop",
		description:
			"Hadoop 运行环境、Hive 建表与 HQL 查询、本地数据导入；大数据课完成过 Hive 作业并留存了运行截图。",
		icon: "simple-icons:apachehive",
		category: "database",
		level: "beginner",
		experience: { years: 0, months: 5 },
		color: "#FDEE21",
	},

	// ---------------- 工具与环境 ----------------
	{
		id: "git",
		name: "Git / GitHub",
		description:
			"add / commit / push、分支与合并、.gitignore 规则、SSH key 免密推送；博客和商城代码都托管在 GitHub，靠 Cloudflare Pages 自动构建。",
		icon: "logos:git-icon",
		category: "tools",
		level: "intermediate",
		experience: { years: 1, months: 0 },
		color: "#F05032",
	},
	{
		id: "linux",
		name: "Linux / Shell",
		description:
			"常用文件与权限命令、进程查看、软件安装、vim 基础编辑；在课程服务器和云主机上做过练习。",
		icon: "logos:linux-tux",
		category: "tools",
		level: "beginner",
		experience: { years: 0, months: 8 },
		color: "#FCC624",
	},
	{
		id: "cloudflare",
		name: "Cloudflare Pages",
		description:
			"静态站点部署、自定义域名与 DNS 接管、_headers 缓存策略、Workers 路由；踩过缓存一年不更新的坑，也学会了换文件名绕缓存。",
		icon: "logos:cloudflare",
		category: "tools",
		level: "beginner",
		experience: { years: 0, months: 6 },
		color: "#F38020",
	},

	// ---------------- 数据与算法 ----------------
	{
		id: "pandas",
		name: "Pandas / NumPy",
		description:
			"数据读取与清洗、缺失值与重复值处理、分组聚合、透视表、数组运算；数据处理课做过电商订单清洗和产业就业人员可视化。",
		icon: "simple-icons:pandas",
		category: "other",
		level: "intermediate",
		experience: { years: 1, months: 2 },
		color: "#150458",
	},
	{
		id: "sklearn",
		name: "scikit-learn",
		description:
			"分类 / 回归 / 聚类、8:1:1 数据划分、标准化、混淆矩阵与 ROC / AUC（含手算）、多模型对比与融合；加州房价回归、学生通过预测、手写数字分类（SVM 验证集 0.9667）都做过。",
		icon: "simple-icons:scikitlearn",
		category: "other",
		level: "intermediate",
		experience: { years: 1, months: 0 },
		color: "#F7931E",
	},
	{
		id: "pytorch",
		name: "PyTorch 深度学习",
		description:
			"CNN 训练 Fashion-MNIST、迁移学习、YOLO 目标检测、图像分割与人像分割、遥感融合 DiCNN；能跑通训练—评估—指标统计的完整流程。",
		icon: "logos:pytorch-icon",
		category: "other",
		level: "beginner",
		experience: { years: 0, months: 8 },
		color: "#EE4C2C",
	},
	{
		id: "ensp",
		name: "华为 eNSP 网络配置",
		description:
			"VLAN 与单臂路由、静态 / 动态路由、DHCP 与中继、NAT、ACL、端口安全、Eth-Trunk、VRRP + MSTP、PPP、GRE over IPsec VPN、防火墙安全策略；从大一的静态路由一路做到大二综合实验。",
		icon: "mdi:router-network",
		category: "other",
		level: "intermediate",
		experience: { years: 1, months: 6 },
		color: "#007AFF",
	},
];
