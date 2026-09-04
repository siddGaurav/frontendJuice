export async function OrderApi(ordata) {
      const Dburl = process.env.REACT_APP_DBURL;
    
    try {
        const responce = await fetch(`${Dburl}order/`, {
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


export async function OrderDetails() {
    const Dburl = process.env.REACT_APP_DBURL
     try {
        const responce = await fetch(`${Dburl}order/details`, {
            method: "GET",
            headers: {
                "Content-Type": "application/x-www-form-urlencoded",
                "Authorization": `Bearer ${localStorage.getItem("token")}`
            },
        }
        )

        const data = await responce.json()
        return data;

    } catch (err) {
        console.log(err)

    }
}