import Footer from "./components/footer"
import { useState } from "react"
import Guitar from "./components/Guitar"
import Header from "./components/Header"
import { db } from "./data/guitarras"


function App(){
  const [ guitars ] = useState(db)

  return (
    <>
    <Header ></Header>
    <Guitar ></Guitar>





    <main className="container-xl mt-5">
        <h2 className="text-center">Nuestra Colección</h2>

        <div className="row mt-5">
          {
            guitars.map(guitar => <Guitar 
              key={guitar.id}
              nombre={guitar.nombre}
              precio={guitar.precio}
              guitar={guitar}
               />)
          }

        </div>
    </main>
    <Footer></Footer>



    </>
  )
}

export default App