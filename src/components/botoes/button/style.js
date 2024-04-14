import styled from "styled-components";

export const ButtonStyle = styled.button`
    width: ${props => typeof props.width == "number"? (props.width + "px") : (props.width)};
    height: ${props => typeof props.height == "number"? (props.height + "px") : (props.height)};
    padding: ${props => props.padding};
    margin: ${props => props.margin};
    color: ${props => props.color };
    background-color: ${ props => props.background };
    border-radius: ${props => props.border_radius};
    cursor: pointer;
    border: none;
    `;