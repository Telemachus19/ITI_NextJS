import React from 'react';
import Head from 'next/head';
import Link from 'next/link';

export async function getServerSideProps(context) {
  const { params } = context;
  try {
    const res = await fetch(`https://dummyjson.com/quotes/${params.id}`);
    if (res.status === 404) {
      return { notFound: true };
    }
    const data = await res.json();
    return {
      props: {
        quote: data
      }
    };
  } catch (error) {
    console.error("Error fetching quote SSR details:", error);
    return {
      notFound: true
    };
  }
}

const QuoteDetail = ({ quote }) => {
  if (!quote) return null;

  return (
    <>
      <Head>
        <title>Quote #{quote.id} Details | NextJS Wisdom</title>
        <meta name="description" content={`"${quote.quote}" - A quote by ${quote.author}`} />
      </Head>

      <div className="container py-5">
        <div className="mb-4">
          <Link href="/quotes" className="btn btn-outline-dark rounded-pill px-4 hover-lift">
            ← Back to Quotes
          </Link>
        </div>

        <div className="row justify-content-center">
          <div className="col-md-8 col-lg-6">
            <div className="card border-0 shadow-lg rounded-4 overflow-hidden quote-detail-card position-relative p-5 text-center bg-white">
              {/* Decorative quotation background */}
              <span className="giant-quote-mark position-absolute">“</span>
              
              <div className="position-relative z-index-2 py-4">
                <span className="badge bg-primary px-3 py-2 rounded-pill text-uppercase mb-4 shadow-sm" style={{ letterSpacing: '1px' }}>
                  Quote #{quote.id}
                </span>
                
                <h2 className="quote-phrase fs-2 fw-medium text-dark lh-base mb-4 italic-text">
                  "{quote.quote}"
                </h2>
                
                <div className="h4 text-primary fw-bold">— {quote.author}</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx global>{`
        .quote-detail-card {
          min-height: 350px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-top: 5px solid #1e3c72 !important;
        }
        .giant-quote-mark {
          font-size: 14rem;
          color: rgba(30, 60, 114, 0.04);
          top: -20px;
          left: 30px;
          font-family: Georgia, serif;
          user-select: none;
        }
        .z-index-2 {
          position: relative;
          z-index: 2;
        }
        .italic-text {
          font-style: italic;
        }
        .hover-lift {
          transition: transform 0.2s ease, box-shadow 0.2s ease;
        }
        .hover-lift:hover {
          transform: translateY(-2px);
        }
      `}</style>
    </>
  );
};

export default QuoteDetail;