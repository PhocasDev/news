import { useState } from "react";
function Tracker() {
    const [Tracker, setTracker] = useState({
        name: "phocas"


    });
    const handleChange = (e) => {
        const { name, value } = e.targett;
        setTracker({
            ...Tracker, [name]: value
        });
    };
    return (
        <div>
            <>

                <h2>Form input Tracker</h2>
                <input
                    type="text"
                    name="phocas"
                    placeholder="uncle"
                    value={Tracker.phocas}
                    onChange={handleChange} />
            </>

        </div>
    );
}
export default Tracker;