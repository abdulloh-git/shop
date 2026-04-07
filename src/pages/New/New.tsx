import { useEffect, useState, type FC } from "react"
import "./New.scss"
import { ProductCard } from "../../components/Cards/ProductCard"
import { useProductStore } from "../../store/DataAnalyses"

const New: FC = () => {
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
        if (!selectedFilter) return product.stock > 10; // Default to new items
        if (selectedFilter === "price") return product.stock > 10;
        if (selectedFilter === "Мужские") return product.category.toLowerCase().includes("men") && product.stock > 10;
        if (selectedFilter === "Женские") return product.category.toLowerCase().includes("women") && product.stock > 10;
        if (selectedFilter === "Новинки") return product.stock > 10; 
        return product.stock > 10;
    }).sort((a, b) => {
        if (selectedFilter === "price") return a.price - b.price;
        return 0;
    });

    if (loading) return <div>Loading data...</div>;
    return (
        <div className="new">
            <div className="container">
                <div className="new__btns">
                    <div className="new__btns-left">
                            <select className="new__btns-left_choice" value={selectedOption} onChange={handleFilterChange}>
                            <option value="" className="new__btns-left_choice-p">Все</option>
                            <option value="price" className="new__btns-left_choice-p">По цене</option>
                            <option value="Мужские" className="new__btns-left_choice-p">Мужские</option>
                            <option value="Женские" className="new__btns-left_choice-p">Женские</option>
                            <option value="Новинки" className="new__btns-left_choice-p">Новинки</option>
                        </select>
                        <button className="new__btns-left_btn" onClick={applyFilter}>Применить</button>
                    </div>
                    <div className="new__btns-num">Общее кол-во товаров-{filteredProducts.length}</div>
                </div>
                <div className="new__grid">
                    {filteredProducts.map((product) => (
                        <ProductCard key={product.id} item={product} />
                    ))}
                </div>
            </div>
        </div>
    )
}

export default New