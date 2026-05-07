import React from "react";

export default function MenuItemCard({ item, onAddToCart, added }) {
	return (
		<div className="card h-100 shadow-sm border-0">
			<div className="card-body d-flex flex-column">
				<h5 className="card-title">{item.itemName ?? item.name ?? "Unnamed item"}</h5>
				<p className="text-muted small flex-grow-1">{item.itemDescription ?? item.description ?? "—"}</p>
				<div className="d-flex justify-content-between align-items-center mt-2">
					<span className="fw-bold text-success">₹{item.itemPrice ?? item.price ?? 0}</span>
					{onAddToCart && (
						<button
							className={`btn btn-sm ${added ? "btn-success" : "btn-primary"}`}
							onClick={() => onAddToCart(item)}
							disabled={added}
						>
							{added ? "✅ Added!" : "+ Add to Cart"}
						</button>
					)}
				</div>
				{(item.isSpecial ?? false) && (
					<div className="mt-2">
						<span className="badge bg-warning text-dark">Special</span>
					</div>
				)}
			</div>
		</div>
	);
}
