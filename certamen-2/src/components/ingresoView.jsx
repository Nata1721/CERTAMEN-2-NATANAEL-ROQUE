import React, { useState } from 'react'
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { Dropdown } from 'primereact/dropdown';

function IngresoView({ventas}) {
    const listaPelis = ["Wifi Ralph", "Dragon Ball Super Broly","Cascanueces", "El Grinch"]
    const [pelicula, setPelicula] = useState(listaPelis[0])
    const listaAux = []
    ventas.forEach(objeto => {
        if(objeto.pelicula == pelicula){
            listaAux.push(objeto)
        }
    });

    

    return (
        <>
        <Dropdown value={pelicula} onChange={(e) => setPelicula(e.value)} options={listaPelis} optionLabel="pelicula" 
                    placeholder="Ventas por películas" className="w-full md:w-14rem" />
        <DataTable value={listaAux} paginator rows={5} rowsPerPageOptions={[5, 10, 25, 50]} tableStyle={{ minWidth: '50rem' }}>
            <Column field="dia" header="Día" style={{ width: '25%' }}></Column>
            <Column field="pelicula" header="Pelicula" style={{ width: '25%' }}></Column>
            <Column field="cantidad" header="Cantidad De Entradas" style={{ width: '25%' }}></Column>
            <Column field="aPagar" header="Valor a Pagar" style={{ width: '25%' }}></Column>
        </DataTable>
        
        </>
    )
}

export default IngresoView
