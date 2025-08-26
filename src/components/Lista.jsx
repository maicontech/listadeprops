import Item from "./Item"

function Lista (){
    return(
        <>

        <h1>Cantores</h1>
            <h2>Dfideliz</h2>
            <ul>
                <Item 
                album_famoso="Sou Rock N'Roll"
                nome_real='Felipe Micaela' 
                mais_famosa= 'Cê tá bem - Remix'
                ouvintes_mensais='2.599.244'
                />
                
            </ul>

            <h2>Yunk Vino</h2>
            <ul>
                <Item 
                album_famoso='237' 
                nome_real='Marcos Vinicius' 
                mais_famosa='Leans, Pt.2'
                ouvintes_mensais='2.872.774'
                />  
            </ul>

            <h2>Alee</h2>
            <ul>
                <Item 
                album_famoso='Caos' 
                nome_real='Eduardo Fernandes' 
                mais_famosa='Party'
                ouvintes_mensais='3.112.064'
                />  
            </ul>

            <h2>Daniel Caesar</h2>
            <ul>
                <Item 
                album_famoso='Freudian' 
                nome_real='Ashton Simmonds' 
                mais_famosa='Japanese Denim'
                ouvintes_mensais='34.532.879'
                />  
            </ul>

            <h2>Jé</h2>
            <ul>
                <Item 
                album_famoso='O bagulho é trap II' 
                nome_real='Jessé Santiago' 
                mais_famosa='Bola outro'
                ouvintes_mensais='856.502'
                />  
            </ul>

            <h2>Orochi</h2>
            <ul>
                <Item 
                album_famoso='Celebridade' 
                nome_real='Flávio César' 
                mais_famosa='Amor de fim de noite'
                ouvintes_mensais='8.942.161'
                />  
            </ul>

            <h2>Kyan</h2>
            <ul>
                <Item 
                album_famoso='Dois quebrada inteligente' 
                nome_real='Renan Mesquita' 
                mais_famosa='USD, é USD!'
                ouvintes_mensais='4.097.893'
                />  
            </ul>

            <h2>CJota</h2>
            <ul>
                <Item 
                album_famoso='Traumas e vícios' 
                nome_real='Jão Victor Martins' 
                mais_famosa='Esqueceu seu brinco'
                ouvintes_mensais='2.464.448'
                />  
            </ul>

            <h2>BK</h2>
            <ul>
                <Item 
                album_famoso='ICARUS' 
                nome_real='Abebe Bikila' 
                mais_famosa='Musicas de amor nunca mais'
                ouvintes_mensais='7.186.330'
                />  
            </ul>

            <h2>Ryu, the Runner</h2>
            <ul>
                <Item 
                album_famoso='EVDC Deluxe' 
                nome_real='Ryan Gonçalves' 
                mais_famosa='Embalo'
                ouvintes_mensais='2.634.580'
                />  
            </ul>

</>
        )
    }

export default Lista;