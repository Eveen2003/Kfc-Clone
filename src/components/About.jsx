import { Component } from "react";
import AboutCard from "./AboutCard";
import {offerData} from "../data.js";
export default class About extends Component
{
    render()
    {
        return<>
        <div className="about_page_container">
             <h1 id="about_heading">Save More as you order</h1>
             <div id="about_cards_section_container">
                {offerData.map(item=><AboutCard imgSrc={item.bannerImage} title={item.title} minOrderValue={item.minOrderValue} cta={item.ctaText} dataLinks={item.detailsLink}/>)}
             </div>
        </div>
        </>
    }
}