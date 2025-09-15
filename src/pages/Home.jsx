import Navigation from "../components/Navigation";
import profile from "../assets/profile.jpeg";
import About from "../pages/About";

const Home =()=>{
    return (
        <>
        <Navigation/>
            <div classname="content">
                <div className="image" id="image">
                </div>
                <div className="text">
                    <h1>SHILPASHREE C</h1>
                    <h3>Software Developer | Student | CSE Enthusiast</h3>
                </div>     
            </div>
        
        </>
    )
}
export default Home;