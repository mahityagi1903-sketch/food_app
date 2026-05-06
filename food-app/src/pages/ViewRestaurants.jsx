import { useEffect, useState } from "react";
import axios from "axios";

export default function ViewRestaurants() {

    const [restaurants, setRestaurants] = useState([]);

    useEffect(() => {
        fetchRestaurants();
    }, []);

    const fetchRestaurants = async () => {
        const res = await axios.get("http://localhost:8086/restaurants");
        setRestaurants(res.data);
    };

    return (
        <>
            <h2>All Restaurants</h2>

            {restaurants.map((r) => (
                <div key={r.id}>
                    <h3>{r.name}</h3>
                    <p>{r.location}</p>
                    <p>{r.cuisine}</p>
                    <p>{r.rating}</p>
                </div>
            ))}
        </>
    );
}  