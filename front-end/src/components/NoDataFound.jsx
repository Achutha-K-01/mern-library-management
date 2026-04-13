import { PiSmileySadDuotone } from "react-icons/pi";

function NoDataFound(){
    return(
        <>
            <PiSmileySadDuotone style={{fontSize: "100px", marginTop: "40px", color: "#1E3A8A"}}/>
            <h3 style={{color: "#1E3A8A"}}>No Books Data Found...</h3>
        </>
    )
}

export default NoDataFound;