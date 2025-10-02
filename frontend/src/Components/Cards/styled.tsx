import styled from "styled-components"

export const GridSection = styled.section`
    display: flex;
    justify-content: center;
    max-width: 2600px;
    margin: 0 auto;
`

export const ContainerList = styled.div`
    width: 700px;
    height: 1000px;
    margin: 50px;
`

export const ContainerTitle = styled.h2`
    text-align: center;
    font-size: 32px;
    margin-bottom: 20px;
`

export const ContainerCard = styled.div`
    display: flex;
    justify-content: center;

`

export const ContainerText = styled.h2`
    text-align: center;
    font-size: 60px;
    font-weight: 400;
    color: #f0f8ff8f;
    margin-top: 30rem;
`

//Pendente
export const CardStyleBlue = styled.div`
    padding: 10px 40px;
    border: 5px solid #0432ff;
    /* background-color: #2d3e8b84; */
    background-color: #36373dc6;
    box-shadow: 1px 1px 5px black;
    border-radius: 20px;
    margin: 20px;
    width: 20rem;

`
//Em andamento
export const CardStyleYellow = styled.div`
    padding: 10px 40px;
    border: 5px solid #f7ff04;
    /* background-color: #e9f320bc; */
    background-color: #36373dc6;
    box-shadow: 1px 1px 5px black;
    border-radius: 20px;
    margin: 20px;
    width: 20rem;

`
//Concluído
export const CardStyleGreen = styled.div`
    padding: 10px 40px;
    border: 5px solid #078b19;
    /* background-color: #39c025a6; */
    background-color: #36373dc6;
    box-shadow: 1px 1px 5px black;
    border-radius: 20px;
    margin: 20px;
    width: 20rem;

`
//Atrasado
export const CardStyleRed = styled.div`
    padding: 10px 40px;
    border: 5px solid #d51b21;
    /* background-color: #9d112b84; */
    background-color: #36373dc6;
    box-shadow: 1px 1px 5px black;
    border-radius: 20px;
    margin: 20px;
    width: 20rem;

`

export const ItemCard = styled.div`
    margin-bottom: 20px;
    border-bottom: 1px solid #ccc;

`

export const ItemH3 = styled.h3`
    font-weight: 500;
`

export const ItemParagraph = styled.p`
    margin: 8px 0px;
    color: #0c0c0c;
    background-color: #b7b5b5b6;
    padding: 5px;
    border-radius: 5px;
`

export const ItemArea = styled.p`
    height: 90px;
    margin: 8px 0px;
    color: #0c0c0c;
    background-color: #b7b5b5b6;
    padding: 5px;
    border-radius: 5px;
`

export const ButtonCard = styled.button`
    display: flex;
    margin: 0 auto;
    padding: 10px 15px;
    background-color: #c2c2c2;
    color: black;
    border: none;
    border-radius: 8px;
    text-transform: uppercase;
    font-weight: 600;
    cursor: pointer;
`