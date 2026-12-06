import {
	FaInstagram,
	FaFacebookF,
	FaTwitter,
	FaWhatsapp,
} from "react-icons/fa";

export const navLinks = [
	{
		id: "home",
		label: "اكتشف لادن",
		path: "/",
	},
	{
		id: "about",
		label: "إرث الدار",
		path: "/about",
	},
	{
		id: "collection",
		label: "مجموعات لادن",
		path: "/collection",
	},
	{
		id: "trial",
		label: "عينات الألهام",
		path: "/trial",
	},
	{
		id: "contact",
		label: "تواصل مع الدار",
		path: "/contact",
	},
];

export const footerNavigation = [
	{
		id: "quick-links",
		label: "روابط سريعة",
		submenu: [
			{
				id: "home",
				label: "اكتشف لادن",
				path: "/",
			},
			{
				id: "about",
				label: "إرث الدار",
				path: "/about",
			},
			{
				id: "contact",
				label: "تواصل مع الدار",
				path: "/contact",
			},
			{ id: "trial", label: "عينات الإلهام", path: "/catalog/10ml" },
		],
	},
	{
		id: "ladun-collections",
		label: "مجموعات لادن",
		submenu: [
			{ id: "Heritage", label: "مجموعةالتراث", path: "/catalog/100ml" },
			{ id: "Odyssey", label: "مجموعة الرحلات", path: "/catalog/50ml" },
			{ id: "Velvet", label: "مجموعة المسك", path: "/catalog/10ml" },
			{ id: "Attars", label: "الأصدارات الخاصة", path: "/catalog/10ml" },
		],
	},
];

export const socialIcons = [
	{
		id: "instagram",
		name: "إنستجرام",
		icon: FaInstagram,
		path: "https://instagram.com",
	},
	{
		id: "twitter",
		name: "تويتر",
		icon: FaTwitter,
		path: "https://twitter.com",
	},
	{
		id: "facebook",
		name: "فيسبوك",
		icon: FaFacebookF,
		path: "https://facebook.com",
	},
	{
		id: "whatsapp",
		name: "واتساب",
		icon: FaWhatsapp,
		path: "https://whatsapp.com",
	},
];
