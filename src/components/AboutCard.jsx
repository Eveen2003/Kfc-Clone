import { Component } from "react";
export default class AboutCard extends Component
{
    constructor(props)
    {
        super(props);
    }
    render()
    {
        
        return<>
        <div className="about_card_container" >
            <img src={this.props.imgSrc} className="about_card_image"/>
            <h1 id="about_card_title">{this.props.title}</h1>
            <p id="about_card_paragraph">Min. Order Value {this.props.minOrderValue}</p>
            <a href="">{this.props.dataLinks}</a>
            <button id="apply_offer_button">{this.props.cta}</button>
        </div>
        </>
    }
}