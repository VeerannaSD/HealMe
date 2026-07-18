import "./Header.css";
import doctor_icon  from "../../assets/icons/doctor_icon.png";
export default function Header(){

    return(

        <header className="header">

            <div className="hospital">

                <div className="logo">
                    <img src={doctor_icon} alt="Doctor_icon" />
                </div>

                <div>
                    <h2>Sharada Hospital</h2>
                </div>

            </div>

            <div className="doctor-info">

                <span>🔔</span>

                <span>⚙</span>

                <span className="doctor">

                    👤 Dr. Ramu Avakkanavar

                </span>

            </div>

        </header>

    )

}