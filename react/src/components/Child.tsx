
import GrandChild from "./GrandChild";
// define the props correctly
export default function Child(props:any){
    return (
        <>
        <GrandChild count={props.count} setCount={props.setCount} />
        </>
    )
}