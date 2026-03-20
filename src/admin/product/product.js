import { useState } from "react";
import './product.css';

export default function AddProductPage() {
    const [formData, setFormData] = useState({
        product_name: "",
        product_price: "",
        product_desc: "",
        product_sku: "",
        product_unit: "",
        cat_id: "",
    });

    const [image, setImage] = useState(null);
    const [preview, setPreview] = useState(null);
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        setImage(file);
        setPreview(URL.createObjectURL(file));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            const data = new FormData();

            Object.keys(formData).forEach((key) => {
                data.append(key, formData[key]);
            });

            if (image) {
                data.append("product_img", image);
            }

            const res = await fetch("YOUR_API_URL_HERE", {
                method: "POST",
                body: data,
            });

            const result = await res.json();
            console.log(result);
            alert("Product Created Successfully!");
        } catch (error) {
            console.log(error);
            alert("Something went wrong!");
        }

        setLoading(false);
    };

    return (
        <div className="container">
            <div className="form-card">
                <h2>Add New Product</h2>

                <form onSubmit={handleSubmit}>
                    <input
                        type="text"
                        name="product_name"
                        placeholder="Product Name"
                        value={formData.product_name}
                        onChange={handleChange}
                        required
                    />

                    <input
                        type="number"
                        name="product_price"
                        placeholder="Product Price"
                        value={formData.product_price}
                        onChange={handleChange}
                        required
                    />

                    <textarea
                        name="product_desc"
                        placeholder="Product Description"
                        value={formData.product_desc}
                        onChange={handleChange}
                    />

                    <input
                        type="text"
                        name="product_sku"
                        placeholder="Product SKU"
                        value={formData.product_sku}
                        onChange={handleChange}
                    />

                    <input
                        type="text"
                        name="product_unit"
                        placeholder="Product Unit (kg, pcs, etc)"
                        value={formData.product_unit}
                        onChange={handleChange}
                    />

                    <input
                        type="text"
                        name="cat_id"
                        placeholder="Category ID"
                        value={formData.cat_id}
                        onChange={handleChange}
                    />

                    <input type="file" onChange={handleImageChange} accept="image/*" />

                    {preview && (
                        <img src={preview} alt="preview" className="preview-img" />
                    )}

                    <button type="submit">
                        {loading ? "Creating..." : "Create Product"}
                    </button>
                </form>
            </div>
        </div>
    );
}
