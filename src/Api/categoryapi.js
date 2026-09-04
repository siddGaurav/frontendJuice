export async function CreateCategoryApi(categoryData) {



     const Dburl = process.env.REACT_APP_DBURL;
    {
        try {
            const response = await fetch(`${Dburl}category`, {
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