import AppNavbar from "../components/AppNavbar/AppNavbar";

function AppLayout({firstName}){
    return (
        <AppNavbar firstName={firstName}/>
    )
}

export default AppLayout;