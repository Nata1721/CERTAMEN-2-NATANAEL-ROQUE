import React, { useRef, useState } from 'react'
import { Dropdown } from 'primereact/dropdown';
import { SelectButton } from 'primereact/selectbutton';
import { InputNumber } from 'primereact/inputnumber';
import { InputText } from 'primereact/inputtext';
import { FloatLabel } from "primereact/floatlabel"; 
import { ListBox } from 'primereact/listbox';
import { Toast } from 'primereact/toast';
import { Button } from 'primereact/button';
import { Messages } from 'primereact/messages';
import { Panel } from 'primereact/panel';

function IngresoForm({ingresarVenta = () =>{}}) {
    const [dia, setDia] = useState("Lunes")
    const [pago, setPago] = useState("Efectivo")
    const [cantidad, setCantidad] = useState(1)
    const [ciudad, setCiudad] = useState("")
    

    const dias = ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado", "Domingo"]
    const tipoPago = ["Efectivo", "Débito"]
    const listaPelis = ["Wifi Ralph", "Dragon Ball Super Broly","Cascanueces", "El Grinch"]
    const toast = useRef(null)
    const msg = useRef(null)
    const [pelicula, setPelicula] = useState(listaPelis[0])


    const clickBoton = () =>{
        if(ciudad != ""){
            const aPagar = cantidad * 5000
            const objeto = {dia, pago, cantidad, ciudad, pelicula, aPagar}
            ingresarVenta(objeto)
            toast.current.show({severity:"success", summary: "Venta realizada", detail: "Se ha realizado la venta con éxito"})
            return;
        }
        msg.current.show({ id: '1', sticky: true, severity: 'Error', summary: 'Venta no registrada', detail: 'El campo ciudad no puede estar vacío', closable: true });
    }


    return (
        <>
        <Toast ref={toast}/>
        <Messages ref={msg} />
        <Panel>
            <div className="row">
                <div className="col-9 mb-3">
                    <Dropdown value={dia} onChange={(e) => setDia(e.value)} options={dias} optionLabel="dia" 
                placeholder="Seleccione un día" className="w-full md:w-14rem" />
                </div>
                
                <div className="col-3 mb-3">
                    <SelectButton value={pago} onChange={(e) => setPago(e.value)} options={tipoPago} />
                </div>
            
                

            </div>
                

            
            
            
            <div className="flex-auto mb-3">
                <label htmlFor="minmax-buttons" className="font-bold block mb-2">Cantidad de entradas</label>
                <InputNumber inputId="minmax-buttons" value={cantidad} onValueChange={(e) => setCantidad(e.value)}  showButtons min={1} max={10} />
            </div>
            <div className="card flex justify-content-center mt-3 mb-3">
                <FloatLabel>
                    <InputText id="ciudad" value={ciudad} onChange={(e) => setCiudad(e.target.value)} />
                    <label htmlFor="ciudad">Ciudad</label>
                </FloatLabel>
            </div>
            
            <div className="card flex justify-content-center">  
                <ListBox value={pelicula} onChange={(e) => setPelicula(e.value)} options={listaPelis} className="w-full md:w-14rem" />
            </div>
        </Panel>
        <div className="card flex justify-content-center"> 
            <Button label="Ingresar Venta" onClick={clickBoton}/>
        </div>
        
        
        </>
    )
}

export default IngresoForm
