const Section = () => {
  return (
    <>
      <section className="s1">
        <div className="round1">
          <div className="ktaba">
            <h2>Sell around <br /> the world</h2>
            <p>
              Lorem ipsum dolor sit amet consectetur <br /> adipisicing elit. Ipsum, aliquam <br />
              Lorem ipsum dolor sit amet.
            </p>
          </div>

          <div className="l7sab">
            <div>
              <h1>50+</h1>
              <p>payment gateways</p>
            </div>
            <div>
              <h1>175</h1>
              <p>countries</p>
            </div>
            <div>
              <h1>50</h1>
              <p>languages</p>
            </div>
          </div>
        </div>
      </section>

      <div className="round2">
        <div className="live">
          <i className="fa-regular fa-headphones" style={{ color: "#FFD43B" }}></i>
          <h2>Live support</h2>
          <p>Expert support whenever you need it.</p>
          <br />
          <h5>
            Learn more <i className="fa-solid fa-arrow-right" style={{ color: "#0a0a09" }}></i>
          </h5>
        </div>

        <div className="Ecwid">
          <i className="fa-solid fa-icons" style={{ color: "#FFD43B" }}></i>
          <h2>Ecwid App Market</h2>
          <p>
            Take your store to the next level with <br /> new tools and apps from our Ecwid <br /> partners
          </p>
          <h5>
            Learn more <i className="fa-solid fa-arrow-right" style={{ color: "#0a0a09" }}></i>
          </h5>
        </div>

        <div className="mobile">
          <i className="fa-solid fa-mobile-screen-button" style={{ color: "#FFD43B" }}></i>
          <h2>Manage on Mobile</h2>
          <p>
            Manage business on the go with the <br /> Ecwid Mobile App
          </p>
          <br />
          <h5>
            Learn more <i className="fa-solid fa-arrow-right" style={{ color: "#0a0a09" }}></i>
          </h5>
        </div>
      </div>

      <br />
      <br />
      <br />

      <div className="round3">
        <div className="tira">
          <h2>Your free online store is <br /> just a few clicks away</h2>
        </div>
        <div className="bo">
          <button type="button">
            Get started for free <i className="fa-solid fa-arrow-right" style={{ color: "#0a0a09" }}></i>
          </button>
          <p>No credit card required</p>
        </div>
      </div>
    </>
  );
};

export default Section;
