export async function singpApi(formdata) {
    try {
        const responce = await fetch('http://localhost:8081/api/v1/auth/signup', {
            method: "POST",
            headers: {
                "Content-Type": "application/x-www-form-urlencoded",
            },
            body: new URLSearchParams(formdata),
        }).then(res => res.json());

        return responce;

    } catch (error) {
        console.error('Error during signup:', error);
        throw error;
    }
}