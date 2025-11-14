function CustomButton({label}){
    return(
        <button style={{
            padding :"20px 15px",
            margin :"5px",
            borderRadius:"5px",
            border:"none",
            backgroundColor:"blue",
            color:"white"
        }}>
{label}
        </button>

        
    );
}
export default CustomButton;