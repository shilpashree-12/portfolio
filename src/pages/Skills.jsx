import Navigation from "../components/Navigation";
import Project from "../pages/Project";

const Skills =()=>{
    return (
        <>
        <Navigation/>
        <div className="skill-1">
            <h2><u>Skill Summary</u></h2>
            <ul>
                Full stack web developer.<br></br>
                Experienced in adobe photoshop.
            </ul>
        </div>
        <div className="skills">
            <div className="skill">
                <h2>FRONT-END</h2>
                <ul>
                <li><p>HTML</p></li>
                <li><p>CSS</p></li>
                <li><p>JAVASCRIPT</p></li>
                </ul>
            </div>
            <div className="skill">
                <h2>BACK-END</h2>
                <ul>
                <li><p>PYTHON</p></li>
                <li><p>JAVA</p></li>
                <li><p>C PROGRAMMING</p></li>
                </ul>
            </div>
            <div className="skill">
                <h2>OTHERS</h2>
                <ul>
                <li><p>SQL DATABASE</p></li>
                <li><p>ADOBE PHOTOSHOP</p></li>
                </ul>
            </div>

        </div>
    
        </>
    )
}
export default Skills;