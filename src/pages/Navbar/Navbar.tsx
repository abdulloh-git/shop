import { useState, type FC } from "react"
import logo from "../../components/img/logo.svg"
import { Link } from "react-router-dom"
import cart from "../../components/img/cart.svg"
import { useProductStore } from "../../store/DataAnalyses"
import "./Navbar.scss"

const Navbar: FC = () => {
    const { cart: cartItems, removeFromCart } = useProductStore();
    const [showCart, setShowCart] = useState(false);

    const totalPrice = cartItems.reduce((sum, item) => sum + item.price, 0);

    return (
        <header className="header">
            <div className="container">
                <nav className="header__nav">
                    <Link to="/" className="header__nav-logo">
                        <img src={logo} alt="" />
                    </Link>
                    <ul className="header__nav-list">
                        <li className="header__nav-link_item">
                            <Link to="/New" className="header__nav-list_item-link">Новинки</Link>
                        </li>
                        <li className="header__nav-link_item">
                            <Link to="/Male" className="header__nav-list_item-link">Мужское</Link>
                        </li>
                        <li className="header__nav-link_item">
                            <Link to="/Female" className="header__nav-list_item-link">Женское</Link>
                        </li>
                        <li className="header__nav-link_item">
                            <Link to="/Sales" className="header__nav-list_item-link">Скидки</Link>
                        </li >
                    </ul>
                    <div className="header__nav-cart" onClick={() => setShowCart(!showCart)}>
                        <img src={cart} alt="" />
                        {cartItems.length > 0 && <span className="header__nav-cart-count">{cartItems.length}</span>}
                    </div>
                </nav>
            </div>
            
            {showCart && (
                <div className="cart-modal">
                    <div className="cart-modal-content">
                        <div className="cart-modal-header">
                            <h2>Корзина</h2>
                            <button className="cart-modal-close" onClick={() => setShowCart(false)}>✕</button>
                        </div>
                        {cartItems.length === 0 ? (
                            <p className="cart-modal-empty">Корзина пуста</p>
                        ) : (
                            <>
                                <div className="cart-modal-items">
                                    {cartItems.map((item) => (
                                        <div key={item.id} className="cart-modal-item">
                                            <img src={item.thumbnail} alt={item.title} className="cart-modal-item-img" />
                                            <div className="cart-modal-item-details">
                                                <h4>{item.title}</h4>
                                                <p>Цена: {item.price} сум</p>
                                                <p>Скидка: {item.discountPercentage}%</p>
                                            </div>
                                            <button className="cart-modal-item-remove" onClick={() => removeFromCart(item.id)}>Удалить</button>
                                        </div>
                                    ))}
                                </div>
                                <div className="cart-modal-footer">
                                    <p className="cart-modal-total">Итого: {totalPrice} сум</p>
                                </div>
                            </>
                        )}
                    </div>
                </div>
            )}
        </header>
    )
}

export default Navbar