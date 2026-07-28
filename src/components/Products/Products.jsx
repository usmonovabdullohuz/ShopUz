import React, { useEffect, useState } from 'react'
import './Products.scss'

function Products() {
    const [products, setProducts] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState("")

    const [currentPage, setCurrentPage] = useState(1)
    const limit = 12

    const [searchTerm, setSearchTerm] = useState("")
    const [sortType, setSortType] = useState("sortby")

    const [selectedProduct, setSelectedProduct] = useState(null)

    useEffect(() => {
        async function fetchProducts() {
            setLoading(true)
            try {
                let url = "";
                if (searchTerm.trim() !== "") {
                    url = `https://dummyjson.com/products/search?q=${searchTerm}&limit=0`;
                } else {
                    url = `https://dummyjson.com/products?limit=0`;
                }
                const res = await fetch(url)
                const data = await res.json()
                setProducts(data.products || [])
            } catch (error) {
                setError(error.message);
            } finally {
                setLoading(false)
            }
        }

        const delayDebounceFn = setTimeout(() => {
            fetchProducts();
            setCurrentPage(1);
        }, 400);

        return () => clearTimeout(delayDebounceFn);
    }, [searchTerm])

    const handleSort = (e) => {
        const value = e.target.value;
        setCurrentPage(1);
        setSortType(value);
    };

    const getSortedProducts = () => {
        let sorted = [...products];
        if (sortType === "name") {
            sorted.sort((a, b) => a.title.localeCompare(b.title, undefined, { numeric: true, sensitivity: 'base' }));
        } else if (sortType === "price") {
            sorted.sort((a, b) => {
                const priceA = a.price - (a.price * a.discountPercentage / 100);
                const priceB = b.price - (b.price * b.discountPercentage / 100);
                return priceA - priceB;
            });
        } else if (sortType === "stock") {
            sorted.sort((a, b) => b.stock - a.stock);
        }
        return sorted;
    };

    const sortedProducts = getSortedProducts();
    const indexOfLastProduct = currentPage * limit;
    const indexOfFirstProduct = indexOfLastProduct - limit;
    const currentProducts = sortedProducts.slice(indexOfFirstProduct, indexOfLastProduct);

    const totalPages = Math.ceil(sortedProducts.length / limit);
    const pageNumbers = [];
    for (let i = 1; i <= totalPages; i++) {
        pageNumbers.push(i);
    }
    return (
        <>
            <section className='sect1'>
                <div className="input__d">
                    <input
                        type="text"
                        placeholder='Search products...'
                        className='input1'
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
                <select
                    value={sortType}
                    onChange={handleSort}
                    className="sort-select"
                >
                    <option value="sortby" hidden>Sort by</option>

                    <option value="default">Default</option>
                    <option value="name">Name</option>
                    <option value="price">Price</option>
                    <option value="stock">Stock</option>
                </select>
            </section>
            <section className='products'>
                <div className="products__list">
                    {error && <div style={{ color: 'red' }}>{error}</div>}

                    {loading ? (
                        <div className="loading-text">Yuklanmoqda...</div>
                    ) : currentProducts.length === 0 ? (
                        <div className="loading-text">Mahsulot topilmadi.</div>
                    ) : (
                        currentProducts.map((product) => {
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
                        })
                    )}
                </div>

                {!loading && totalPages > 1 && (
                    <div className="pagination">
                        {pageNumbers.map((number) => (
                            <button
                                key={number}
                                onClick={() => setCurrentPage(number)}
                                className={`page-btn ${currentPage === number ? 'active' : ''}`}
                            >
                                {number}
                            </button>
                        ))}
                    </div>
                )}
            </section>

            {selectedProduct && (() => {
                const modalPrice = (selectedProduct.price - (selectedProduct.price * selectedProduct.discountPercentage / 100)).toFixed(2);
                return (
                    <div className="modal-overlay" onClick={() => setSelectedProduct(null)}>
                        <div className="modal-content" onClick={(e) => e.stopPropagation()}>

                            <div className="modal-left">
                                <img src={selectedProduct.thumbnail} alt={selectedProduct.title} />
                            </div>

                            <div className="modal-right">
                                <h1 className="modal-title">{selectedProduct.title}</h1>

                                <div className="modal-desc-section">
                                    <h4 className="desc-heading">Description</h4>
                                    <p className="desc-text">{selectedProduct.description}</p>
                                </div>

                                <div className="modal-details">
                                    <p>Category: <strong>{selectedProduct.category}</strong></p>
                                    <p className="modal-price-line">
                                        Price: <span className="old-price">${selectedProduct.price}</span>
                                        <strong className="new-price">${modalPrice}</strong>
                                    </p>
                                    <p>Rating: <span className="star-icon">⭐</span> <strong>{selectedProduct.rating}</strong></p>
                                    <p>Stock: <strong>{selectedProduct.stock} pieces</strong></p>
                                </div>

                                <button className="back-btn" onClick={() => setSelectedProduct(null)}>
                                    Back...
                                </button>
                            </div>

                        </div>
                    </div>
                );
            })()}
        </>
    )
}

export default Products