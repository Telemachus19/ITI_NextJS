import React, { useState } from 'react';
import { useRouter } from 'next/router';
import Link from 'next/link';
import Head from 'next/head';

export async function getStaticPaths() {
  // Pre-render the first few popular products at build time,
  // others will be rendered on-demand via ISR (blocking fallback).
  return {
    paths: [
      { params: { id: '1' } },
      { params: { id: '2' } },
      { params: { id: '3' } }
    ],
    fallback: 'blocking'
  };
}

export async function getStaticProps({ params }) {
  try {
    const res = await fetch(`https://dummyjson.com/products/${params.id}`);
    if (res.status === 404) {
      return { notFound: true };
    }
    const data = await res.json();
    return {
      props: {
        product: data
      },
      revalidate: 10 // Re-generate page every 10 seconds (ISR)
    };
  } catch (error) {
    console.error("Error fetching product detail:", error);
    return {
      notFound: true
    };
  }
}

const ProductDetail = ({ product }) => {
  const router = useRouter();
  
  // State for active image in gallery
  const [activeImage, setActiveImage] = useState(product?.thumbnail || '');

  // Handle fallback state
  if (router.isFallback) {
    return (
      <div className="d-flex justify-content-center align-items-center min-vh-100 bg-light">
        <div className="text-center">
          <div className="spinner-border text-primary" role="status" style={{ width: '3rem', height: '3rem' }}>
            <span className="visually-hidden">Loading...</span>
          </div>
          <p className="mt-3 text-muted fw-semibold">Loading product details...</p>
        </div>
      </div>
    );
  }

  if (!product) return null;

  const discountedPrice = product.discountPercentage
    ? (product.price * (1 - product.discountPercentage / 100)).toFixed(2)
    : product.price.toFixed(2);

  // Combine images array, ensuring we have a unique list of valid images
  const allImages = Array.from(new Set([product.thumbnail, ...(product.images || [])])).filter(Boolean);

  return (
    <>
      <Head>
        <title>{product.title} | Premium Product Detail</title>
        <meta name="description" content={product.description} />
      </Head>

      <div className="container py-5">
        {/* Back Link */}
        <div className="mb-4">
          <Link href="/products" className="btn btn-outline-dark rounded-pill px-4 hover-lift d-inline-flex align-items-center gap-2">
            ← Back to Products
          </Link>
        </div>

        {/* Product Details Section */}
        <div className="card border-0 shadow-lg rounded-4 overflow-hidden mb-5">
          <div className="row g-0">
            {/* Left: Product Images Gallery */}
            <div className="col-lg-6 bg-light p-4 d-flex flex-column justify-content-between align-items-center">
              <div className="main-image-container d-flex align-items-center justify-content-center mb-4" style={{ height: '380px', width: '100%' }}>
                <img
                  src={activeImage || product.thumbnail}
                  alt={product.title}
                  className="img-fluid object-fit-contain rounded-3 transition-all main-image"
                  style={{ maxHeight: '350px', maxWidth: '100%' }}
                />
              </div>

              {/* Thumbnails */}
              {allImages.length > 1 && (
                <div className="d-flex gap-2 overflow-x-auto w-100 justify-content-center py-2 px-1">
                  {allImages.map((img, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setActiveImage(img)}
                      className={`btn p-0 border-2 rounded-3 overflow-hidden bg-white thumbnail-btn ${
                        (activeImage === img || (!activeImage && idx === 0)) ? 'border-primary shadow-sm' : 'border-light'
                      }`}
                      style={{ width: '64px', height: '64px' }}
                    >
                      <img src={img} alt={`${product.title} thumb ${idx}`} className="w-100 h-100 object-fit-contain" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Right: Product Details Info */}
            <div className="col-lg-6 p-5 d-flex flex-column justify-content-between">
              <div>
                {/* Meta details */}
                <div className="d-flex justify-content-between align-items-center mb-3">
                  <span className="badge bg-primary px-3 py-2 rounded-pill text-uppercase letter-spacing-1">{product.category}</span>
                  {product.brand && <span className="text-secondary fw-semibold">Brand: {product.brand}</span>}
                </div>

                <h1 className="fw-bold text-dark mb-3 display-6">{product.title}</h1>

                {/* Rating */}
                <div className="d-flex align-items-center mb-4">
                  <div className="d-flex text-warning me-2">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <span key={i} className="fs-5">
                        {i < Math.round(product.rating) ? '★' : '☆'}
                      </span>
                    ))}
                  </div>
                  <span className="fw-semibold text-dark me-1">{product.rating}</span>
                  <span className="text-muted small">({product.reviews?.length || 0} customer reviews)</span>
                </div>

                <hr />

                {/* Price section */}
                <div className="mb-4">
                  {product.discountPercentage ? (
                    <div>
                      <div className="d-flex align-items-center gap-2 mb-1">
                        <span className="text-decoration-line-through text-muted fs-5">${product.price}</span>
                        <span className="badge bg-danger rounded-pill">-{Math.round(product.discountPercentage)}% OFF</span>
                      </div>
                      <span className="text-success fw-bold display-5">${discountedPrice}</span>
                    </div>
                  ) : (
                    <span className="text-dark fw-bold display-5">${product.price}</span>
                  )}
                  <p className="text-muted small mt-2">Inclusive of all taxes</p>
                </div>

                {/* Description */}
                <p className="text-secondary mb-4 leading-relaxed fs-6">{product.description}</p>

                {/* Product Stats Grid */}
                <div className="row row-cols-2 g-3 mb-4">
                  <div className="col">
                    <div className="border rounded p-3 bg-light">
                      <small className="text-muted d-block text-uppercase fw-semibold mb-1">Availability</small>
                      <span className={`fw-bold ${product.stock > 0 ? 'text-success' : 'text-danger'}`}>
                        {product.stock > 0 ? `In Stock (${product.stock} units)` : 'Out of Stock'}
                      </span>
                    </div>
                  </div>
                  <div className="col">
                    <div className="border rounded p-3 bg-light">
                      <small className="text-muted d-block text-uppercase fw-semibold mb-1">Warranty</small>
                      <span className="fw-bold text-dark">{product.warrantyInformation || 'N/A'}</span>
                    </div>
                  </div>
                  <div className="col">
                    <div className="border rounded p-3 bg-light">
                      <small className="text-muted d-block text-uppercase fw-semibold mb-1">Shipping</small>
                      <span className="fw-bold text-dark">{product.shippingInformation || 'Standard shipping'}</span>
                    </div>
                  </div>
                  <div className="col">
                    <div className="border rounded p-3 bg-light">
                      <small className="text-muted d-block text-uppercase fw-semibold mb-1">Return Policy</small>
                      <span className="fw-bold text-dark">{product.returnPolicy || '30 days returns'}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Button Mock */}
              <div className="mt-4">
                <button type="button" className="btn btn-dark btn-lg w-100 rounded-pill py-3 fw-bold shadow-sm hover-lift d-flex justify-content-center align-items-center gap-2">
                  <span>🛒</span> Add to Shopping Cart
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Customer Reviews Section */}
        <div className="mb-5">
          <h3 className="fw-bold text-dark mb-4">Customer Reviews</h3>
          {product.reviews && product.reviews.length > 0 ? (
            <div className="row g-4">
              {product.reviews.map((review, idx) => (
                <div key={idx} className="col-md-6">
                  <div className="card h-100 border-0 shadow-sm rounded-4 p-4 bg-white hover-lift">
                    <div className="d-flex justify-content-between align-items-start mb-3">
                      <div>
                        <h6 className="fw-bold text-dark mb-1">{review.reviewerName}</h6>
                        <small className="text-muted">{new Date(review.date).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' })}</small>
                      </div>
                      <div className="d-flex text-warning">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <span key={i} className="small">
                            {i < review.rating ? '★' : '☆'}
                          </span>
                        ))}
                      </div>
                    </div>
                    <p className="card-text text-secondary italic mb-0">"{review.comment}"</p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="card border-0 shadow-sm rounded-4 p-5 text-center bg-white">
              <p className="text-muted fs-5 mb-0">No reviews yet for this product.</p>
            </div>
          )}
        </div>
      </div>

      <style jsx global>{`
        .main-image {
          transition: transform 0.3s cubic-bezier(0.165, 0.84, 0.44, 1);
        }
        .main-image:hover {
          transform: scale(1.03);
        }
        .thumbnail-btn {
          transition: border-color 0.2s ease, transform 0.2s ease;
        }
        .thumbnail-btn:hover {
          transform: scale(1.05);
        }
        .hover-lift {
          transition: transform 0.2s cubic-bezier(0.165, 0.84, 0.44, 1), box-shadow 0.2s ease;
        }
        .hover-lift:hover {
          transform: translateY(-3px);
          box-shadow: 0 10px 20px rgba(0,0,0,0.08) !important;
        }
        .letter-spacing-1 {
          letter-spacing: 0.05em;
        }
        .leading-relaxed {
          line-height: 1.6;
        }
      `}</style>
    </>
  );
};

export default ProductDetail;