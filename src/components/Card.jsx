import { Component } from "react";
export default class Card extends Component{
  constructor(props)
  {
    super(props)
  }
  render()
  {
    return <div className="menu_card">
        <img id="card_img" src={this.props.img} alt="" />
        <h2>{this.props.title}</h2>
    </div>
  }
}
