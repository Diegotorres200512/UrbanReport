import { Link } from "@inertiajs/react";
import "./HeaderComponent.css";


function HeaderComponent(){
    return(
        <header className="header">
            <h1 className="title">welcome</h1>
            
                <ul className="link-list">
                    <li>

                        <link href="App">Login</link>
                    </li>



                    
                </ul>
            

        </header>
    );
}

export default HeaderComponent;
