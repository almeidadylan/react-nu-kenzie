import styled from "styled-components";

export const H3Styled = styled.h3`
    font-size: 18px;
    text-align: center;
    color: #323232;
    margin-top: 25px;
`;

export const H6Styled = styled.h6`
    font-size: 12px;
    color: #323232;
    text-align: left;
    margin: 10px 0px 5px 3px;
`;

export const FormStyled = styled.section`
    background-color: white;
    border-radius: 5px;
    width: 320px;
    height: 340px;
    display: flex;
    flex-direction: column;
    align-items: center;
    margin-left: 200px;
    
    @media escreen and (max-width: 768px) {
        
    }
`;




export const DivStyled = styled.div`

`;

export const PStyled = styled.a`
    color: #404040;
    margin: 15px 0 20px 0;
    font-size: 13px;
    cursor: pointer;

    &:hover {
        color: blue;
    }

`;