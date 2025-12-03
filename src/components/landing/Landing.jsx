
import "./Landing.module.css"
import styles from "./Landing.module.css"
import { useNavigate } from "react-router-dom"

export default function Landing (){
    const navigate = useNavigate()
    return (
       <div className={styles.cuerpo}>
       <div className={styles.titulo} >Pagina de compras</div>
     
       <div className={styles.desarrollo}>Compra todo tipo de articulos Gorras, Camisas, Zapatos, Busos, Chaquetas</div>
      
       <button className={styles.boton} onClick={()=>navigate('/') }>Deacuerdo / ingresar</button>
       
       </div>
    ) 
}