import { Component } from "react";
import Card from "./Card";
import { menuFoods1,menuFoods2 } from "../data";
export default class Menu extends Component{
    render()
    {
        return<>
            <div className="menu_section_container">
                <div className="menu_text_container">
                    <h1 id="menu_text">LET'S ORDER FOR DELIVERY, PICK UP, OR DINE-IN</h1>
                    <button id="start_order_button">Start Order</button>
                </div>
                <div className="browse_menu_categories_container">
                    <div id="browse_menu_categories_container_heading">
                        <h2 id="browse_menu_categories_text">BROWSE MENU CATEGORIES</h2>
                    </div>
                    <div className="menu_items_container">
                        <div className="epic_bucket_container">
                            <img id="epic_bucket_img" src="https://images.ctfassets.net/wtodlh47qxpt/wAKmOMcpTm0yfspLrl20B/a49799960b22ba96b733f54971d96825/KFC-category-EPIC-Bucket-1_All-in-one-bucket-delivery_-28th-JAN_1.jpg?fm=webp&fit=fill" alt="" />
                            <h1>Epic Bucket Of the Day</h1>
                        </div>
                        <div className="container_2">
                            {
                                menuFoods1.map(item=><Card img={item.img} title={item.title}/>)
                            }
                        </div>
                        <div className="card_container_3">
                            {
                                menuFoods2.map(item=><Card img={item.img} title={item.title}/>)
                            }
                        </div>
                        <div className="card_container_3">
                            <Card img="https://images.ctfassets.net/wtodlh47qxpt/1cS5c1DDcmYuwT0g2edC3f/48712d8b753b8cb6c6abd662398fec70/KFC-Beverages.jpg?fm=webp&fit=fill" title="Beverage & Desserts"/>
                            <div className="view_all_menu_container">
                                <img style={{width:"100%"}} src="https://online.kfc.co.in/static/media/Finger_lickInDesk.a7d05386.svg" alt="" />
                            </div>
                        </div>
                        

                    </div>
                </div>



            </div>
        </>
           
    }
}