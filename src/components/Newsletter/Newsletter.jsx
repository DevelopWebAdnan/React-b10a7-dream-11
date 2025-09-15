
const Newsletter = () => {
    return (
        <div className="bg-banner-shadow bg-white bg-no-repeat text-center px-60 py-24 rounded-3xl bg-cover max-w-7xl mx-auto relative -bottom-40 z-10">
            <h1 className="font-bold text-3xl mb-4">Subscribe to our Newsletter</h1>
            <p className="inter-medium text-xl mb-6">Get the latest updates and news right in your inbox!</p>
            <form action="">
                <input type="email" className="w-96 border border-gray-300 px-8 py-5 rounded-xl mr-4" name="" id="" placeholder='Enter your email' />
                <input type="button" className="font-bold px-8 py-5 rounded-xl bg-btn_bpl_dream_11" value="Subscribe" />
            </form>
        </div>
    );
};

export default Newsletter;