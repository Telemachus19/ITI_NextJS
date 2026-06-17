import React from 'react';
import Link from 'next/link';

const HomeComponent = () => {
    const modules = [
        {
            title: "🛍️ Products Catalog",
            description: "Explore our collection generated with Incremental Static Regeneration (ISR). Search, filter, and sort products in real time.",
            link: "/products",
            badge: "ISR",
            badgeColor: "bg-success"
        },
        {
            title: "💡 Daily Quotes",
            description: "Browse inspiration delivered with Server-Side Rendering (SSR). Keep track of wisdom with periodic toast alerts.",
            link: "/quotes",
            badge: "SSR",
            badgeColor: "bg-primary"
        },
        {
            title: "🍳 Recipes Book",
            description: "View static recipes rendered using Incremental Static Regeneration with revalidation intervals.",
            link: "/recipes",
            badge: "ISR",
            badgeColor: "bg-warning text-dark"
        },
        {
            title: "📄 About & Blog",
            description: "Learn more about the application routing structure or read static markdown blog entries.",
            link: "/about",
            badge: "Static",
            badgeColor: "bg-secondary"
        }
    ];

    return (
        <div className="py-4">
            {/* Quick stats / Features grid */}
            <div className="row g-4 mt-2">
                {modules.map((mod, idx) => (
                    <div key={idx} className="col-md-6">
                        <div className="card h-100 border-0 shadow-sm p-4 rounded-4 module-card position-relative overflow-hidden bg-white">
                            <span className={`position-absolute top-0 end-0 m-3 badge ${mod.badgeColor} px-3 py-2 rounded-pill fw-bold`}>
                                {mod.badge}
                            </span>
                            <div className="card-body p-0 d-flex flex-column justify-content-between">
                                <div>
                                    <h4 className="fw-bold text-dark mb-3 mt-1">{mod.title}</h4>
                                    <p className="text-secondary mb-4 leading-relaxed">{mod.description}</p>
                                </div>
                                <div>
                                    <Link href={mod.link} className="btn btn-outline-primary rounded-pill px-4 hover-lift fw-semibold">
                                        Explore Module →
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <style jsx>{`
                .module-card {
                    transition: transform 0.3s cubic-bezier(0.165, 0.84, 0.44, 1), box-shadow 0.3s ease;
                }
                .module-card:hover {
                    transform: translateY(-5px);
                    box-shadow: 0 15px 30px rgba(30, 60, 114, 0.1) !important;
                }
                .hover-lift {
                    transition: transform 0.2s ease;
                }
                .hover-lift:hover {
                    transform: translateX(3px);
                }
                .leading-relaxed {
                    line-height: 1.6;
                    font-size: 0.95rem;
                }
            `}</style>
        </div>
    );
};

export default HomeComponent;