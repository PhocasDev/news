function StudentScore({name,score}){
    return(
        <div style={{
            border:"1px solid black",
            padding:"2opx",
            margin:"1opx 0",
            width:"250px",
            borderRadius:"8px",
            text:"2xl"
        }}>


<h3>Student:{name}</h3>
<p>Score:{score}</p>
        </div>
    );
}
export default StudentScore;