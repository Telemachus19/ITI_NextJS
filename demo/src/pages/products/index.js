import React, { useState, useTransition } from 'react';
import Link from 'next/link';
import Head from 'next/head';

export async function getStaticProps() {
  try {
    const res = await fetch("https://dummyjson.com/products?limit=100");
    const data = await res.json();
    return {
      props: {
        initialProducts: data.products || []
      },
      revalidate: 10 // ISR revalidation rate
    };
  } catch (error) {
    console.error("Error fetching products:", error);
    return {
      props: {
        initialProducts: []
      },
      revalidate: 10
    };
  }
}

const ProductsIndex = ({ initialProducts }) => {
  // Search inputs (immediate values for input elements)
  const [searchInput, setSearchInput] = useState('');
  const [categoryInput, setCategoryInput] = useState('all');
  const [sortInput, setSortInput] = useState('none');

  // Deferred values using useTransition to prevent typing lag
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortBy, setSortBy] = useState('none');
  const [isPending, startTransition] = useTransition();

  // Handle Search Input Change
  const handleSearchChange = (e) => {
    const val = e.target.value;
    setSearchInput(val);
    startTransition(() => {
      setSearchQuery(val);
    });
  };

  // Handle Category Filter Change
  const handleCategoryChange = (cat) => {
    setCategoryInput(cat);
    startTransition(() => {
      setSelectedCategory(cat);
    });
  };

  // Handle Sort Change
  const handleSortChange = (e) => {
    const val = e.target.value;
    setSortInput(val);
    startTransition(() => {
      setSortBy(val);
    });
  };

  // Extract unique categories from products
  const categories = ['all', ...new Set(initialProducts.map(p => p.category))];

  // Perform filtration & sorting
  const filteredProducts = initialProducts.filter(product => {
    const matchesSearch = 
      product.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (product.brand && product.brand.toLowerCase().includes(searchQuery.toLowerCase())) ||
      product.description.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    
    return matchesSearch && matchesCategory;
  });

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === 'price-asc') return a.price - b.price;
    if (sortBy === 'price-desc') return b.price - a.price;
    if (sortBy === 'rating-desc') return b.rating - a.rating;
    if (sortBy === 'rating-asc') return a.rating - b.rating;
    return 0;
  });

  return (
    <>
      <Head>
        <title>Explore Premium Products | NextJS Store</title>
        <meta name="description" content="Discover our wide range of premium products. Search, filter, and sort to find the best deals." />
      </Head>

      <div className="container py-5">
        {/* Header section with modern design */}
        <div className="text-center mb-5">
          <h1 className="display-4 fw-bold mb-3" style={{
            background: 'linear-gradient(45deg, #1e3c72, #2a5298)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent'
          }}>
            Explore Our Collection
          </h1>
          <p className="text-muted fs-5">
            Discover premium quality products selected just for you
          </p>
        </div>

        {/* Filter and Search controls */}
        <div className="card shadow-sm border-0 p-4 mb-4 bg-light">
          <div className="row g-3 align-items-center">
            {/* Search Bar */}
            <div className="col-md-5">
              <label htmlFor="search-input" className="form-label fw-semibold text-secondary">Search Products</label>
              <div className="position-relative">
                <input
                  id="search-input"
                  type="text"
                  className="form-control form-control-lg border-2 shadow-sm-hover"
                  placeholder="Search by title, brand, description..."
                  value={searchInput}
                  onChange={handleSearchChange}
                  style={{ borderRadius: '10px' }}
                />
                {isPending && (
                  <span className="position-absolute end-0 top-50 translate-middle-y me-3 spinner-border spinner-border-sm text-primary" role="status">
                    <span className="visually-hidden">Filtering...</span>
                  </span>
                )}
              </div>
            </div>

            {/* Sort Dropdown */}
            <div className="col-md-3">
              <label htmlFor="sort-select" className="form-label fw-semibold text-secondary">Sort By</label>
              <select
                id="sort-select"
                className="form-select form-select-lg border-2"
                value={sortInput}
                onChange={handleSortChange}
                style={{ borderRadius: '10px' }}
              >
                <option value="none">Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating-desc">Rating: High to Low</option>
                <option value="rating-asc">Rating: Low to High</option>
              </select>
            </div>

            {/* Category selection */}
            <div className="col-md-4">
              <label className="form-label fw-semibold text-secondary">Category Filter</label>
              <div className="d-flex flex-wrap gap-2" style={{ maxHeight: '110px', overflowY: 'auto', padding: '5px' }}>
                {categories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => handleCategoryChange(cat)}
                    className={`btn btn-sm px-3 py-1 text-capitalize border-0 rounded-pill transition-all ${
                      categoryInput === cat
                        ? 'btn-primary shadow-sm fw-semibold'
                        : 'btn-outline-secondary bg-white text-dark border'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Pending state text / loader */}
        {isPending && (
          <div className="text-center text-primary mb-3">
            <span className="spinner-grow spinner-grow-sm me-2" role="status"></span>
            Updating results...
          </div>
        )}

        {/* Products Grid */}
        <div className={`row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4 transition-opacity ${isPending ? 'opacity-50' : 'opacity-100'}`}>
          {sortedProducts.length > 0 ? (
            sortedProducts.map((p) => {
              // Calculate discount price if any
              const discountedPrice = p.discountPercentage
                ? (p.price * (1 - p.discountPercentage / 100)).toFixed(2)
                : p.price.toFixed(2);

              return (
                <div key={p.id} className="col">
                  <div className="card h-100 border-0 shadow-sm rounded-4 overflow-hidden product-card hover-glow">
                    {/* Badge */}
                    {p.discountPercentage && (
                      <span className="badge bg-danger position-absolute m-3 end-0 py-2 px-3 rounded-pill fw-bold" style={{ zIndex: 10 }}>
                        -{Math.round(p.discountPercentage)}% OFF
                      </span>
                    )}
                    {/* Card Image */}
                    <div className="position-relative bg-light text-center py-4" style={{ height: '220px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <img
                        src={p.thumbnail}
                        alt={p.title}
                        className="img-fluid max-h-100 object-fit-contain transition-transform"
                        style={{ maxHeight: '180px', width: 'auto' }}
                      />
                    </div>
                    {/* Card Body */}
                    <div className="card-body d-flex flex-column p-4">
                      <div className="d-flex justify-content-between align-items-start mb-2">
                        <span className="text-uppercase text-muted fw-bold small letter-spacing-1">{p.category}</span>
                        <div className="d-flex align-items-center">
                          <span className="text-warning me-1">★</span>
                          <span className="fw-semibold text-dark small">{p.rating}</span>
                        </div>
                      </div>
                      
                      <h5 className="card-title fw-bold text-dark mb-2 line-clamp-1">{p.title}</h5>
                      <p className="card-text text-muted mb-4 small flex-grow-1 line-clamp-2">{p.description}</p>
                      
                      <div className="d-flex justify-content-between align-items-center mt-auto">
                        <div>
                          {p.discountPercentage ? (
                            <>
                              <span className="text-decoration-line-through text-muted small me-2">${p.price}</span>
                              <span className="text-success fw-bold fs-5">${discountedPrice}</span>
                            </>
                          ) : (
                            <span className="text-dark fw-bold fs-5">${p.price}</span>
                          )}
                        </div>
                        <Link href={`/products/${p.id}`} className="btn btn-dark btn-sm rounded-pill px-4 py-2 hover-lift fw-semibold">
                          View Details
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })
          ) : (
            <div className="col-12 text-center py-5">
              <div className="display-6 text-muted mb-3">No products found</div>
              <p className="text-secondary">Try adjusting your search query or filters.</p>
            </div>
          )}
        </div>
      </div>

      <style jsx global>{`
        .product-card {
          transition: transform 0.3s cubic-bezier(0.165, 0.84, 0.44, 1), box-shadow 0.3s ease;
        }
        .product-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 15px 30px rgba(0,0,0,0.1) !important;
        }
        .product-card img {
          transition: transform 0.5s ease;
        }
        .product-card:hover img {
          transform: scale(1.05);
        }
        .hover-lift {
          transition: transform 0.2s ease, background-color 0.2s ease;
        }
        .hover-lift:hover {
          transform: translateY(-2px);
        }
        .line-clamp-1 {
          display: -webkit-box;
          -webkit-line-clamp: 1;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
        .line-clamp-2 {
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
        .transition-all {
          transition: all 0.2s ease-in-out;
        }
        .transition-opacity {
          transition: opacity 0.2s ease-in-out;
        }
        .letter-spacing-1 {
          letter-spacing: 0.05em;
        }
      `}</style>
    </>
  );
};

export default ProductsIndex;