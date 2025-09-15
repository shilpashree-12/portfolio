import Navigation from "../components/Navigation";
import Contact from "../pages/Contact";

const Project =()=>{
    return (
        <>
        <Navigation/>
        <h2 className="p-1">Projects</h2>
        <div className="projects">
            <div className="project">
                <div className="pro1"></div>
                <h2>Protfolio</h2>
                <p>This portfolio project will show case my skills and projects.</p>
            </div>
            <div className="project">
                <div className="pro2"></div>
                <h2>Shopping cart</h2>
                <p>This application is for buying products through online</p>
            </div>
        </div>
        
        </>
    )
}
export default Project;