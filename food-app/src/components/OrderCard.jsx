import React from "react";

const STATUS_COLOR = {
	Placed: "warning", PLACED: "warning",
	Preparing: "info", PREPARING: "info",
	Delivered: "success", DELIVERED: "success",
};
const STATUS_LABEL = {
	Placed: "🕐 Placed", PLACED: "🕐 Placed",
	Preparing: "👨‍🍳 Preparing", PREPARING: "👨‍🍳 Preparing",
	Delivered: "✅ Delivered", DELIVERED: "✅ Delivered",
};

export default function OrderCard({ order }) {
	const status = order.orderStatus ?? order.status ?? "Placed";
	const items = Array.isArray(order.items) ? order.items : [];
	return (
		<div className="card mb-3 shadow-sm border-0">
			<div className={`card-header d-flex justify-content-between align-items-center bg-${STATUS_COLOR[status] || "secondary"} bg-opacity-25`}>
				<span className="fw-bold">🧾 Order #{String(order.id).slice(-5)}</span>
				<span className={`badge bg-${STATUS_COLOR[status] || "secondary"}`}>
					{STATUS_LABEL[status] || status}
				</span>
			</div>
			<div className="card-body">
				{items.length > 0 ? (
					<ul className="list-unstyled mb-2">
						{items.map((item, idx) => (
							<li key={item.id ?? idx} className="d-flex justify-content-between text-muted small border-bottom py-1">
								<span>{item.name ?? item.itemName} × {item.qty ?? item.quantity ?? 1}</span>
								<span>₹{(item.price ?? 0) * (item.qty ?? item.quantity ?? 1)}</span>
							</li>
						))}
					</ul>
				) : <p className="text-muted small">No item details available.</p>}
				<div className="d-flex justify-content-between align-items-center mt-2">
					<strong className="text-success">Total: ₹{order.orderAmount ?? 0}</strong>
					<small className="text-muted">{order.orderDate ?? ""}</small>
				</div>
			</div>
		</div>
	);
}
