export async function Loginapi(loginData) {
    try {


        const Dburl = process.env.REACT_APP_DBURL
        const responce = await fetch(`${Dburl}auth/login`, {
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