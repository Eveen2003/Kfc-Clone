import { Component } from "react";
export default class NavBar extends Component
{
    render()
    {
        return<>
            <header className="header_bar">
                <div className="location_access">
                    <img src="https://online.kfc.co.in/static/media/Search_Pin.e88a4d93.svg" alt="Location pin" id="loc_img"/ ><p className="loc_content">Allow location access for local store menu and promos</p>
                    <button className="loc_button">Set Location</button>
                </div>
                <div className="nav_bar">
                    <div className="nav_left">
                        <img src="https://online.kfc.co.in/static/media/kfcLogo.492728c6.svg" alt="" />
                        <ul className="nav_links">
                            <li>Menu</li>
                            <li>Deals</li>
                        </ul>
                    </div>
                    <div className="nav_right">
                        <img src="https://images.ctfassets.net/wtodlh47qxpt/6bJdGLRkksNvWP4LI9ZiFF/cb89d6393492fd093e0f99980abfa39e/Account_Icon.svg?h=36&w=36&fm=webp&fit=fill"></img>
                        <button className="sign_in">Sign in</button>
                        <img id="kfc_img" src="https://w7.pngwing.com/pngs/821/111/png-transparent-kfc-fried-chicken-pepsi-food-chicken-meat-kfc-recipe-cola-cuisine-thumbnail.png"></img>
                    </div>
                </div>
            </header>
        </>
    }
}