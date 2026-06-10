
export default function GrandChild(props:any){
    function handleIncrement() {
        props.setCount(props.count + 1);
    }
    function handleDecrement() {
        if(props.count>0)
        props.setCount(props.count - 1);
    }
    return (
        <>
        <button onClick={handleIncrement}>Increment</button>
        <span> </span>
        <button onClick={handleDecrement}>Decrement</button>
        </>
    )
}