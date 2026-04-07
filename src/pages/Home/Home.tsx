import { useEffect, useState, type FC } from "react"
import "./Home.scss"
import { ProductCard } from "../../components/Cards/ProductCard"
import { useProductStore } from "../../store/DataAnalyses"

const Home: FC = () => {
    const { products, loading, fetchProducts } = useProductStore();
    const [selectedFilter, setSelectedFilter] = useState<string>("");
    const [selectedOption, setSelectedOption] = useState<string>("");

    useEffect(() => {
        fetchProducts();
    }, [fetchProducts]);

    const handleFilterChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
        setSelectedOption(event.target.value);
    };

    const applyFilter = () => {
        setSelectedFilter(selectedOption);
    };

    const filteredProducts = products.filter((product) => {
        if (!selectedFilter) return true;
        if (selectedFilter === "price") return true;
        if (selectedFilter === "Мужские") return product.category.toLowerCase().includes("men");
        if (selectedFilter === "Женские") return product.category.toLowerCase().includes("women");
        if (selectedFilter === "Новинки") return product.stock > 10; 
        return true;
    }).sort((a, b) => {
        if (selectedFilter === "price") return a.price - b.price;
        return 0;
    });

    if (loading) return <div>Loading data...</div>;
    return (
        <div className="home">
            <div className="container">
                <div className="home__btns">
                    <div className="home__btns-left">
                            <select className="home__btns-left_choice" value={selectedOption} onChange={handleFilterChange}>
                            <option value="" className="home__btns-left_choice-p">Все</option>
                            <option value="price" className="home__btns-left_choice-p">По цене</option>
                            <option value="Мужские" className="home__btns-left_choice-p">Мужские</option>
                            <option value="Женские" className="home__btns-left_choice-p">Женские</option>
                            <option value="Новинки" className="home__btns-left_choice-p">Новинки</option>
                        </select>
                        <button className="home__btns-left_btn" onClick={applyFilter}>Применить</button>
                    </div>
                    <div className="home__btns-num">Общее кол-во товаров-{filteredProducts.length}</div>
                </div>
                <div className="home__grid">
                    {filteredProducts.map((product) => (
                        <ProductCard key={product.id} item={product} />
                    ))}
                </div>
            </div>
        </div>
    )
}

export default Home