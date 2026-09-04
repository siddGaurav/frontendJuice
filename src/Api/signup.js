export async function singpApi(formdata) {
    try {
        const DBURL = process.env.REACT_APP_DBURL
        const responce = await fetch(`${DBURL}auth/signup`, {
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