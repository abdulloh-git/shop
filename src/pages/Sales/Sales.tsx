import { useEffect, useState, type FC } from "react"
import "./Sales.scss"
import { ProductCard } from "../../components/Cards/ProductCard"
import { useProductStore } from "../../store/DataAnalyses"

const Sales: FC = () => {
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
        if (!selectedFilter) return product.discountPercentage > 0; // Default to sales items
        if (selectedFilter === "price") return product.discountPercentage > 0;
        if (selectedFilter === "Мужские") return product.category.toLowerCase().includes("men") && product.discountPercentage > 0;
        if (selectedFilter === "Женские") return product.category.toLowerCase().includes("women") && product.discountPercentage > 0;
        if (selectedFilter === "Новинки") return product.stock > 10 && product.discountPercentage > 0; 
        return product.discountPercentage > 0;
    }).sort((a, b) => {
        if (selectedFilter === "price") return a.price - b.price;
        return 0;
    });

    if (loading) return <div>Loading data...</div>;
    return (
        <div className="sales">
            <div className="container">
                <div className="sales__btns">
                    <div className="sales__btns-left">
                            <select className="sales__btns-left_choice" value={selectedOption} onChange={handleFilterChange}>
                            <option value="" className="sales__btns-left_choice-p">Все</option>
                            <option value="price" className="sales__btns-left_choice-p">По цене</option>
                            <option value="Мужские" className="sales__btns-left_choice-p">Мужские</option>
                            <option value="Женские" className="sales__btns-left_choice-p">Женские</option>
                            <option value="Новинки" className="sales__btns-left_choice-p">Новинки</option>
                        </select>
                        <button className="sales__btns-left_btn" onClick={applyFilter}>Применить</button>
                    </div>
                    <div className="sales__btns-num">Общее кол-во товаров-{filteredProducts.length}</div>
                </div>
                <div className="sales__grid">
                    {filteredProducts.map((product) => (
                        <ProductCard key={product.id} item={product} />
                    ))}
                </div>
            </div>
        </div>
    )
}

export default Sales