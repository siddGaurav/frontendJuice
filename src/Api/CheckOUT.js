export async function ApplyCouponApi(order) {
    try {
        const responce = await fetch('http://localhost:8081/api/v1/pay/creater-order', {
            method: "POST",
            headers: {
                "Content-Type": "application/x-www-form-urlencoded",
                "Authorization": `Bearer ${localStorage.getItem("token")}`
            },
            body: new URLSearchParams(order),
        }
        )

        const data = await responce.json()
        return data;

    } catch (err) {
        console.log(err)

    }
}