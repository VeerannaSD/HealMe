import { useState } from "react";

import Header from "../Header/Header";
import Navigation from "../Navigation/Navigation";

import Dashboard from "../../pages/Dashboard";
import Patients from "../../pages/Patients";
import Records from "../../pages/Records";
import Appointments from "../../pages/Appointments";
import Tasks from "../../pages/Tasks";
// import Communication from "../../pages/Communication";

import "./Layout.css";

export default function Layout(){

    const [page,setPage]=useState("Dashboard");

    function renderPage(){

        switch(page){

            case "Patients":
                return <Patients/>;

            case "Records":
                return <Records/>;

            case "Appointments":
                return <Appointments/>;

            case "Tasks":
                return <Tasks/>;

            // case "Communication":
            //     return <Communication/>;

            default:
                return <Dashboard/>;

        }

    }

    return(

        <>

            <Header/>

            <Navigation

                selected={page}

                onChange={setPage}

            />

            <main className="content">

                {renderPage()}

            </main>

        </>

    )

}