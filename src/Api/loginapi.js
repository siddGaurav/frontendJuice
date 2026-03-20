export async function Loginapi(loginData) {
    try {
        const responce = await fetch('http://localhost:8081/api/v1/auth/login', {
            method: "POST",
            headers: {
                "Content-Type": "application/x-www-form-urlencoded",
            },
            body: new URLSearchParams(loginData),
        }).then(res => res.json());
        return responce
    }
    catch (error) {
        console.error("Error during login:", error);
        throw error;
    }

}