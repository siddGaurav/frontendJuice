export async function CreateCategoryApi(categoryData) {
    {
        try {
            const response = await fetch('http://localhost:8081/api/v1/category', {
                method: "POST",
                headers: {
                    "Content-Type": "application/x-www-form-urlencoded",
                },
                body: new URLSearchParams(categoryData),
            }).then(res => res.json());
            return response;
        }
        catch (error) {
            console.error("Error creating category:", error);
            throw error;
        }
    }
}