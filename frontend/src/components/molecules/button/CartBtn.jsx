import { BtnIcon } from "@/components/atoms";
import { LuShoppingCart } from "react-icons/lu";

export const CartBtn = () => {
	return (
		<BtnIcon
			className="btn__cart"
			ariaLabel="اضافة للسلة"
			title="اضافة للسلة"
		>
			<span className="item-count">0</span>
			<LuShoppingCart
				className="icon"
				aria-hidden="true"
				focusable="false"
			/>
		</BtnIcon>
	);
};
