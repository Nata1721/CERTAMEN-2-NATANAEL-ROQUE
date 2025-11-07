import { useEffect, useState } from 'react'
import Barra from './components/barra'
import IngresoForm from './components/ingresoForm'
import { createVenta, getVentas } from './services/ingresoServices'
import IngresoView from './components/ingresoView'


function App() {
  
  const [ventas, setVentas] = useState([])


  const handleIngreso = (venta) =>{
    createVenta(venta)
    setVentas(getVentas())
  }

  useEffect(() => {
        setVentas(getVentas())
    }, [])






  return (
    <>
    <Barra></Barra>
    <div className="row">
      <div className="col">
        <IngresoForm ingresarVenta={handleIngreso}></IngresoForm>
      </div>
      <div className="col">
        <IngresoView ventas={ventas}></IngresoView>
      </div>
    </div>
    </>
  )
}

export default App
