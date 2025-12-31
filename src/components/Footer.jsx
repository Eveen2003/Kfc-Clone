import {Component} from "react";
import { footerData } from "../data";

export default class Footer extends Component{
    render()
    {
        const { brand, columns, extras, socialLinks, copyright } = footerData;
        return <>
            <footer className="footer_container">
                <div className="footer_inner">
                    <div className="footer_brand">
                        {brand.logo && <img src={brand.logo} alt={brand.name} className="footer_brand_logo"/>}
                    </div>

                    <div className="footer_columns">
                        {columns.map((col, idx) => (
                            <div className="footer_column" key={idx}>
                                <h4 className="footer_col_heading">{col.heading}</h4>
                                <ul className="footer_col_links">
                                    {col.links.map((l, i) => (
                                        <li key={i}><a href="#">{l}</a></li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>

                    <div className="footer_extras">
                        <button className="find_store_btn">{extras.findStore.text}</button>
                        <div className="app_links">
                            {extras.appLinks.map((a, i) => (
                                <a className="app_link" key={i} href={a.url}>{a.name}</a>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="footer_bottom">
                    <div className="social">
                        {socialLinks.map((s, i) => (
                            <a key={i} href={s.url} className="social_link">{s.name}</a>
                        ))}
                    </div>
                    <div className="copyright">{copyright}</div>
                </div>
            </footer>
        </>
    }
}