export async function OrderApi(ordata) {
    try {
        const responce = await fetch('http://localhost:8081/api/v1/order/', {
            method: "POST",
            headers: {
                "Content-Type": "application/x-www-form-urlencoded",
                "Authorization": `Bearer ${localStorage.getItem("token")}`
            },
            body: new URLSearchParams(ordata),
        }
        )

        const data = await responce.json()
        return data;

    } catch (err) {
        console.log(err)

    }
}