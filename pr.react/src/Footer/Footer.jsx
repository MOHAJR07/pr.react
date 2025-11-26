const Footer = () => {
  return (
    <>
      <footer>
        <div className="ftrimg">
          <img src="image.png" alt="" />
        </div>

        <div className="listprt1">
          <div>
            <h3>SELL ONLINE</h3>
            <ul>
              <li>Sell Everywhere</li>
              <li>Sell on social</li>
              <li>Sell on Instagram</li>
              <li>Sell on TikTok</li>
              <li>Sell on Facebook</li>
              <li>Sell on Google</li>
              <li>Sell on Amazon</li>
              <li>Sell on WhatsApp</li>
              <li>Sell on Pinterest</li>
              <li>Shop app</li>
            </ul>
          </div>

          <div>
            <h3>PRODUCT</h3>
            <ul>
              <li>Features</li>
              <li>Pricing</li>
              <li>Watch demo</li>
              <li>Buy new button</li>
              <li>Ecommerce Hosting</li>
              <li>Point-of-sale</li>
              <li>Digital Product</li>
              <li>Subscriptions</li>
            </ul>
          </div>

          <div>
            <h3>FOR YOUR <br /> BUSINESS</h3>
            <ul>
              <li>Ecommerce Website</li>
              <li>Wordpress Ecommerce</li>
              <li>Joomla Ecommerce</li>
              <li>Squarespace Ecommerce</li>
              <li>Weebly Ecommerce</li>
              <li>Wix Ecommerce</li>
              <li>Etsy Ecommerce</li>
              <li>Add online</li>
            </ul>
          </div>

          <div>
            <h3>PARTNERS</h3>
            <ul>
              <li>Reseller Program</li>
              <li>Affiliate Program</li>
              <li>White Label Solutions</li>
              <li>Referral Program</li>
              <li>Developers</li>
              <li>App Market</li>
              <li>API Documentation</li>
              <li>Ecwid Expert</li>
            </ul>
          </div>

          <div>
            <h3>COMPANY</h3>
            <ul>
              <li>About us</li>
              <li>Ecwid</li>
              <li>Press</li>
              <li>Sitemap</li>
              <li>Privacy Policy</li>
            </ul>
          </div>

          <div>
            <h3>SUPPORT</h3>
            <ul>
              <li>Help Center</li>
              <li>Product Updates</li>
              <li>Status Monitor</li>
              <li>Free Guides</li>
              <li>Ecwid 101</li>
              <li>Ecwid Academy</li>
            </ul>
          </div>

          <div className="d9">
            <h3>LATEST BLOG</h3>
            <ul>
              <li>Getting Started with TikTok for Small Business</li>
              <li>How to Make Your Products More Discoverable</li>
              <li>How to Make Content for Facebook & Instagram to Grow Sales</li>
            </ul>
          </div>
        </div>
      </footer>

      <div className="footerprt2">
        <div className="inptscl">
          <input type="text" placeholder="Search " />
          <i className="fa-solid fa-magnifying-glass"></i>
        </div>
        <div className="lasticns">
          <i className="fa-solid fa-table-list"></i>
          <i className="fa-solid fa-microphone"></i>
          <i className="fa-brands fa-pinterest"></i>
          <i className="fa-brands fa-facebook"></i>
          <i className="fa-brands fa-twitter"></i>
          <i className="fa-brands fa-instagram"></i>
          <i className="fa-brands fa-youtube"></i>
        </div>
      </div>

      <div className="lstimg">
        <img
          className="d1"
          src="https://developer.apple.com/assets/elements/badges/download-on-the-app-store.svg"
          alt="App Store"
        />
        <img
          className="d2"
          src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg"
          alt="Google Play"
        />
      </div>

      <div className="lst1">
        <div className="hr1">
          <hr />
        </div>
        <div className="links">
          <div className="global">
            <i className="fa-solid fa-earth-americas"></i>
            <h2>GLOBAL</h2>
          </div>
          <div className="links2">
            <h3>DPA</h3>
            <h3>Terms of Service</h3>
            <h3>CCPA Notice</h3>
            <h3>Copyright Policy</h3>
          </div>
        </div>
      </div>
    </> 
  );
};

export default Footer;
