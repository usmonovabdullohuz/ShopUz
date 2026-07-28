import React, { useEffect, useState } from 'react';
import './Category.scss';

function Category() {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedProduct, setSelectedProduct] = useState(null);

    const [searchTerm, setSearchTerm] = useState("");
    const [sortType, setSortType] = useState("sortby");

    useEffect(() => {
        async function fetchAllProducts() {
            setLoading(true);
            try {
                const res = await fetch(`https://dummyjson.com/products?limit=0`);
                const data = await res.json();
                setProducts(data.products || []);
            } catch (error) {
                console.error(error);
            } finally {
                setLoading(false);
            }
        }
        fetchAllProducts();
    }, []);

    const getFilteredAndSortedProducts = () => {
        let result = [...products];
        
        if (searchTerm.trim() !== "") {
            result = result.filter(p => p.title.toLowerCase().includes(searchTerm.toLowerCase()));
        }
        
        if (sortType === "name") {
            result.sort((a, b) => a.title.localeCompare(b.title, undefined, { numeric: true, sensitivity: 'base' }));
        } else if (sortType === "price") {
            result.sort((a, b) => {
                const priceA = a.price - (a.price * a.discountPercentage / 100);
                const priceB = b.price - (b.price * b.discountPercentage / 100);
                return priceA - priceB;
            });
        } else if (sortType === "stock") {
            result.sort((a, b) => b.stock - a.stock);
        }
        return result;
    };

    const filteredProducts = getFilteredAndSortedProducts();
    const groupedProducts = filteredProducts.reduce((acc, product) => {
        const cat = product.category;
        if (!acc[cat]) {
            acc[cat] = [];
        }
        acc[cat].push(product);
        return acc;
    }, {});

    return (
        <div className="category-page">
            
            <section className='sect1'>
                <div className="input__d">
                    <input 
                        type="text" 
                        placeholder='Search in categories...' 
                        className='input1'
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
                <select value={sortType} onChange={(e) => setSortType(e.target.value)} className="sort-select">
                    <option value="sortby" hidden>Sort by</option>
                    <option value="default">Default</option>
                    <option value="name">Name</option>
                    <option value="price">Price</option>
                    <option value="stock">Stock</option>
                </select>
            </section>

            <h1 className="main-category-title">All Categories</h1>
            
            {loading ? (
                <div className="loading-text">Yuklanmoqda...</div>
            ) : Object.keys(groupedProducts).length === 0 ? (
                <div className="loading-text">Mos mahsulot topilmadi.</div>
            ) : (
                Object.keys(groupedProducts).map((categoryName) => (
                    <div key={categoryName} className="category-section">
                        
                        <h2 className="section-title">Category: {categoryName}</h2>
                        
                        <div className="products__list">
                            {groupedProducts[categoryName].map((product) => {
                                const finalPrice = (product.price - (product.price * product.discountPercentage / 100)).toFixed(2);
                                return (
                                    <button key={product.id} className="product-item" onClick={() => setSelectedProduct(product)}>
                                        <img src={product.thumbnail} alt={product.title} />
                                        <h1>{product.title}</h1>
                                        <h2>Category: {product.category}</h2>
                                        <h3>Stock: {product.stock} pieces</h3>
                                        <h3 className="price-box">
                                            Price: <span className="old-price">${product.price}</span> 
                                            <span className="new-price"> ${finalPrice}</span>
                                        </h3>
                                    </button>
                                );
                            })}
                        </div>
                    </div>
                ))
            )}

            {selectedProduct && (() => {
                const modalPrice = (selectedProduct.price - (selectedProduct.price * selectedProduct.discountPercentage / 100)).toFixed(2);
                return (
                    <div className="modal-overlay" onClick={() => setSelectedProduct(null)}>
                        <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                            <div className="modal-left"><img src={selectedProduct.thumbnail} alt={selectedProduct.title} /></div>
                            <div className="modal-right">
                                <h1 className="modal-title">{selectedProduct.title}</h1>
                                <div className="modal-desc-section">
                                    <h4 className="desc-heading">Description</h4>
                                    <p className="desc-text">{selectedProduct.description}</p>
                                </div>
                                <div className="modal-info-container">
                                    <div>Category: <strong>{selectedProduct.category}</strong></div>
                                    <div className="modal-price-box">Price: <span className="old-price">${selectedProduct.price}</span> <strong className="new-price">${modalPrice}</strong></div>
                                    <div className="modal-rating-box">Rating: <span className="star-icon">⭐</span> <strong>{selectedProduct.rating}</strong></div>
                                    <div>Stock: <strong>{selectedProduct.stock} pieces</strong></div>
                                </div>
                                <button className="back-btn" onClick={() => setSelectedProduct(null)}>Back...</button>
                            </div>
                        </div>
                    </div>
                );
            })()}
        </div>
    );
}

export default Category;