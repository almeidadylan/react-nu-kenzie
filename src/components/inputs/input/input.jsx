import { InputStyle } from "./style";

function Input ({ placeholder="texto", label="label", c="fff", bg, w, h, m="0px", p="0px", bdr="0px", type="text", bd="solid 1px black"}) {
    return (
        <InputStyle 
            label={label}
            type={type}
            width={w}
            height={h}
            margin={m}
            padding={p}
            background={bg}
            color={c}
            border_radius={bdr}
            placeholder={placeholder}
            border={bd}
        /> 
    );
};

export default Input;