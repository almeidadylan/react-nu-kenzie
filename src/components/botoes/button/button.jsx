import { ButtonStyle } from "./style";

function Button ({ onClick, text, c="#ffffff", w, h, m="0px", p="0px", bg="none", bd="0px" }) {
    return (
        <ButtonStyle 
            onClick={onClick}            
            width={w} 
            height={h} 
            margin={m} 
            padding={p} 
            background={bg} 
            color={c}
            border_radius={bd}
        >
            {text}
        </ButtonStyle>
    );
};

export default Button;