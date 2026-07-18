import "./Navigation.css";

interface Props{

    selected:string;

    onChange:(page:string)=>void;

}

const menus=[

    "Dashboard",
    "Patients",
    "Records",
    "Appointments",
    "Tasks"

];

export default function Navigation({selected,onChange}:Props){

    return(

        <nav className="nav">

            {

                menus.map(menu=>

                    <button

                        key={menu}

                        className={selected===menu?"active":""}

                        onClick={()=>onChange(menu)}

                    >

                        {menu}

                    </button>

                )

            }

            <button className="logout">

                Logout

            </button>

        </nav>

    )

}