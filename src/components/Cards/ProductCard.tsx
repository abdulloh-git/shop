import type { IProduct } from "../../types/types";
import { useProductStore } from "../../store/DataAnalyses";

export const ProductCard = ({ item }: { item: IProduct }) => {
  const { addToCart } = useProductStore();
  const discountedPrice = item.price - (item.price * item.discountPercentage / 100);

  return (
    <div className="home__block">
      <div className="home__block-img">
        <img src={item.thumbnail} alt="" />
      </div>
      <div className="home__block-desc">
        <div className="home__block-desc_text">
          <h3 className="home__block-desc-h3">{item.title}</h3>
          <p className="home__block-desc-p">{item.price} сум</p>
          <p className="home__block-desc-p">скидка: {discountedPrice.toFixed(2)} сум</p>
        </div>
        <button className="home__block-btn" onClick={() => addToCart(item)}>Купить</button>
      </div>
    </div>
  );
};