const LOCAL_KEY = "SANSMARK_"

const createVenta = (venta) => {
    let lista = [];
    const data = localStorage.getItem(LOCAL_KEY);

    if(data!=null){
        lista = JSON.parse(data)
    }

    lista = [...lista, venta]

    localStorage.setItem(LOCAL_KEY, JSON.stringify(lista))


}

const getVentas = () =>{
    const data = localStorage.getItem(LOCAL_KEY);

    if(data!=null){
        return JSON.parse(data)
    }

    return []

}

export {createVenta, getVentas}