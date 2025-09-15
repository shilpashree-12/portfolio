import Navigation from "../components/Navigation";

const Contact =()=>{
    return (
        <>
        <Navigation/>
        <div className="contact">
            <form>
                <h2> Contact us </h2>

                <label for="Fullname">Fullname: </label>
                <input type="text" placeholder="Fullname" required/>

                <label for="Email">Email ID: </label>
                <input type="email" placeholder="Email" required/>

                <label for="Phone"> Phone no: </label>
                <input type="phone" placeholder="enter Phone number" required/>

                <button type="submit">Contact Us</button>

            </form>
        </div>
    
        </>
    )
}
export default Contact;