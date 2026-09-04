export async function ApplyCouponApi(order) {

    const DBRul = process.env.REACT_APP_DBURL
    try {
        const responce = await fetch(`${DBRul}pay/creater-order`, {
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