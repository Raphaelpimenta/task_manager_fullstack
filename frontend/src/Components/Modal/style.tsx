import styled from "styled-components";

export const BoxStyle = styled.div`
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    background-color: #0e0e0e;
    width: 400px;
    border: 2px solid #000;
    box-shadow: 2px solid #000;
    padding: 32px;

`

export const TitleStyle = styled.h2`
    text-align: center;
    margin-bottom: 30px;
    text-transform: uppercase;
    font-size: 28px;
`

export const TitleEdit = styled.h3`
    margin-top: 20px;
    /* text-transform: uppercase; */
`

export const ParagraphEdit = styled.p`
    margin: 8px 0px;
    color: white;
    background-color: #373737;
    padding: 10px 15px;
    border-radius: 8px;
`

export const FormStyle = styled.form`
    display: flex;
    flex-direction: column;
    
`

export const InputStyle = styled.input`
    margin-bottom: 20px;
    padding: 10px 15px;
    height: 20px;
    border: none;
    border-radius: 8px;
`

export const InputStyleEdit = styled.input`
    margin: 10px 0;
    padding: 10px 15px;
    width: 370px;
    height: 20px;
    border: none;
    border-radius: 8px;
`

export const TextAreaStyled = styled.textarea`
    font-family: Arial, Helvetica, sans-serif;
    padding: 10px 15px;
    height: 80px;
    margin-bottom: 20px;
    line-height: 1.5;
    border-radius: 8px;
    border: none;
    resize: none;
    outline: none;
`

export const TextAreaEdit = styled.textarea`
    font-family: Arial, Helvetica, sans-serif;
    padding: 10px 15px;
    height: 80px;
    margin-bottom: 20px;
    line-height: 1.5;
    border-radius: 8px;
    border: none;
    resize: none;
    outline: none;
`

export const SelectStyle = styled.select`
    padding: 10px 15px;
    width: 200px;
    border: none;
    border-radius: 8px;
    margin-bottom: 20px;
    
`

export const ButtonStyle = styled.button`
    /* display: flex; */
    margin: 0 auto;
    padding: 10px 15px;
    background-color: #217825;
    color: white;
    border: none;
    border-radius: 8px;
    text-transform: uppercase;
    font-weight: 600;
    cursor: pointer;

`

export const ButtonDelete = styled.button`
    display: flex;
    justify-content: center;
    margin: 20px auto 0 auto;
    padding: 10px 15px;
    background-color: #de1a1a;
    color: white;
    border: none;
    border-radius: 8px;
    text-transform: uppercase;
    font-weight: 600;
    cursor: pointer;
`

export const ButtonEditSave = styled.button`
    padding: 5px 10px;
    background-color: #a3d17e;
    color: #070707;
    border: none;
    border-radius: 8px;
    /* text-transform: uppercase; */
    font-weight: 600;
    margin-bottom: 10px;
    cursor: pointer;
    margin-right: 5px;
`

export const ButtonEditCancel = styled.button`
    padding: 5px 10px;
    background-color: #be8b8b;
    color: #070707;
    border: none;
    border-radius: 8px;
    /* text-transform: uppercase; */
    font-weight: 600;
    margin-bottom: 10px;
    cursor: pointer;
`

export const ButtonEdit = styled.button`
    padding: 5px 10px;
    background-color: #6f6f6f;
    color: black;
    border: none;
    border-radius: 8px;
    text-transform: uppercase;
    font-weight: 600;
    margin-bottom: 10px;
    cursor: pointer;
`

export const ButtonCreate = styled.button`
    padding: 15px 30px;
    background-color: #6f6f6f;
    color: white;
    border: none;
    border-radius: 8px;
    text-transform: uppercase;
    font-weight: 600;
    margin: 50px;
    cursor: pointer;
    box-shadow: 4px 3px #000;
`