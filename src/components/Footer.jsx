const footerColumns = [
    {
        title : "Shop",
        links : ["Audio", "Wearable" , "Accessories"],
    },
    {
        title : "Support",
        links : ["Contact" , "Help Center" , "Shipping"],
    },
    {
        title : "Company",
        links : ["About" , "Careers" , "Privacy"],
    },
];

function Footer({storeName , tagline}){

    const currentYear = new Date().getFullYear();

    return(
        <>
            <footer className="footer">
                <div className="footer-container">
                    <div className="footer-brand">
                        <h2>{storeName}</h2>
                        <p>{tagline}</p>
                    </div>

                    <div className="footer-links">
                        {footerColumns.map((column) => (
                            <div key={column.title}>
                                <h4>{column.title}</h4>
                                <ul>
                                    {column.links.map((link) => (
                                        <li key={link}>
                                            {link}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="footer-bottom">
                        <p>
                            © {currentYear} {storeName} . All rights reserved.
                        </p>
                </div>
            </footer>
        </>
    )
}

export default Footer