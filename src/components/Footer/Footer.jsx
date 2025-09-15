import footer_logo from "../../assets/logo-footer.png";

const Footer = () => {
    return (
        <div className="bg-black mt-9 pt-40">
            <img src={footer_logo} className='mx-auto mb-16' alt="" />
            <div className="flex justify-between max-w-7xl mx-auto">
                <div className="w-72">
                    <h3 className="text-xl font-semibold text-white mb-4">About Us</h3>
                    <p className="text-white">We are a passionate team dedicated to providing the best services to our customers.</p>
                </div>
                <div className="w-72">
                    <h3 className="text-xl font-semibold text-white mb-4">Quick Links</h3>
                    <ul className="text-white space-y-4 list-disc">
                        <li><a href="">Home</a></li>
                        <li><a href="">Services</a></li>
                        <li><a href="">About</a></li>
                        <li><a href="">Contact</a></li>
                    </ul>
                </div>
                <div>
                    <h3 className="text-xl font-semibold text-white mb-4">Subscribe</h3>
                    <p className="text-white mb-6">Subscribe to our newsletter for the latest updates.</p>
                    <form action="">
                        <input type="email" className="px-8 py-4 rounded-r-none rounded-l-xl border border-gray-300" name="" id="" placeholder='Enter your email' />
                        <input type="button" className="font-bold px-8 py-4 rounded-r-xl rounded-l-none bg-btn_bpl_dream_11" value="Subscribe" />
                    </form>
                </div>
            </div>
            <p className="mt-20 py-8 text-white text-center">@2024 Your Company All Rights Reserved.</p>
        </div>
    );
};

Footer.propTypes = {
    
};

export default Footer;