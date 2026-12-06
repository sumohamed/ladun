import { useEffect } from "react";

export const useDocumentMeta = (options = {}) => {
	// دعم تمرير العنوان كنص مباشر useDocumentMeta('الرئيسية') أو كـ Object
	const config = typeof options === "string" ? { title: options } : options;

	const { title, dir = "rtl", lang = "ar", favicon = "/favicon.ico" } = config;

	useEffect(() => {
		// 1. تحديث اسم البراند والعنوان
		document.title = title;

		// 2. تحديث اتجاه ولغة الصفحة في وسم <html>
		const htmlElement = document.documentElement;
		htmlElement.setAttribute("dir", dir);
		htmlElement.setAttribute("lang", lang);

		// 3. تحديث الـ Favicon
		if (favicon) {
			let link = document.querySelector("link[rel~='icon']");
			if (!link) {
				link = document.createElement("link");
				link.rel = "icon";
				document.head.appendChild(link);
			}
			link.removeAttribute("type");
			link.href = favicon;
		}
	}, [title, dir, lang, favicon]);
};
