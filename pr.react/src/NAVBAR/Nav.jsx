import image from '../assets/image.png';  
import img1 from '../assets/img1.png';  

const Nvbar = () => {
  return (
    <header>
      <nav>
        <div className="plan1">
        <img src={image} alt="logo" />
          <a href="">sell</a>
          <a href="">market</a>
          <a href="">manage</a>
        </div>

        <div className="btn">
          <a href="">learn</a>
          <a href="">partners</a>
          <a href="">pricing</a>
          <a href="">login</a>
          <button type="button">Get Started For Free</button>
        </div>
      </nav>

      <br />
      <br />

      <div className="text">
        <div className="text1">
          <h1>Start selling online for free</h1>
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Aperiam, ipsa <br />
            Lorem ipsum dolor sit amet consectetur adipisicing.
          </p>
        </div>
      </div>

      <br />

      <div className="textbut">
        <button type="button">Get started for free</button>
        <p>No credit card required</p>
        <img src={img1} alt="" />
      </div>

      <div className="icon">
        <div>
          <h2>
            <i className="fa-solid fa-arrow-up-right-from-square"></i> Capterra
          </h2>
          <i>Best ease of use</i>
        </div>

        <div>
          <h2>
            <i className="fa-solid fa-star"></i> Trustpilot
          </h2>
          <i>4.7 average rating</i>
        </div>

        <div>
          <h2>
            <i className="fa-solid fa-g"></i> Crowd
          </h2>
          <i>Easiest Setup Summer 2021</i>
        </div>

        <div>
          <h2>
            <i className="fa-solid fa-g"></i> Crowd
          </h2>
          <i>Best Usability Summer 2021</i>
        </div>
      </div>

      <br />
      <br />
      <br />
    </header>
  );
};

export default Nvbar;
