import React, { useState } from "react";
import { CreateCategoryApi } from "../../Api/categoryapi.js";
import './category.css';


const CreateCategory = () => {
    const [formData, setFormData] = useState({
        name: "",
        slug: "",
        description: "",
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const responce = await CreateCategoryApi(formData)
        console.log('Create Category response:', responce)

    }

    return (
        <div className="create-category-container">
            <form className="create-category-form" onSubmit={handleSubmit}>
                <h2>Create Category</h2>

                <input
                    type="text"
                    name="name"
                    placeholder="Category Name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                />

                <input
                    type="text"
                    name="slug"
                    placeholder="Slug (example: fresh-juices)"
                    value={formData.slug}
                    onChange={handleChange}
                    required
                />

                <textarea
                    name="description"
                    placeholder="Category Description"
                    value={formData.description}
                    onChange={handleChange}
                ></textarea>

                <button type="submit">Create Category</button>
            </form>
        </div>
    );
};

export default CreateCategory;
