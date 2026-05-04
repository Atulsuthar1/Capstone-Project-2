import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProducts, deleteProduct } from "../features/products/productSlice";

const ProductList = () => {
    const dispatch = useDispatch();
    const products = useSelector(state => state.products.list);
    const [search, setSearch] = useState("");

    useEffect(() => {
        dispatch(fetchProducts());
    }, [dispatch]);

    const filtered = products.filter(p =>
        p.ProductName.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div>
            <input
                placeholder="Search by name"
                onChange={(e) => setSearch(e.target.value)}
            />

            {filtered.length === 0 ? (
                <p>No records found</p>
            ) : (
                <table border="1">
                    <thead>
                        <tr>
                            <th>Name</th>
                            <th>Price</th>
                            <th>Qty</th>
                            <th>Action</th>
                        </tr>
                    </thead>

                    <tbody>
                        {filtered.map((p) => (
                            <tr key={p.id}>
                                <td>{p.ProductName}</td>
                                <td>{p.Price}</td>
                                <td>{p.Qty}</td>
                                <td>
                                    <button onClick={() => dispatch(deleteProduct(p.id))}>
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
        </div>
    );
};

export default ProductList;