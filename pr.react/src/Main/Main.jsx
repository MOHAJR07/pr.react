import img0 from '../assets/img0.png'; // adjust path if needed
import img from '../assets/img.png';    // adjust path if needed

const Main = () => {
  return (
    <section>
      <div className="paragraf">
        <h1>Grow Faster</h1>
        <p>
          Lorem ipsum dolor sit amet consectetur, adipisicing elit. Facilis unde <br />
          omnis odio voluptatem aspernatur quas eveniet excepturi reiciendis repellat, eum <br />
          veritatis ratione officia, provident, porro mollitia error deleniti.
        </p>
        <button>
          Learn more <i className="fa-solid fa-arrow-right"></i>
        </button>
      </div>

      <div className="tswira">
        <img src={img0} alt="grow faster" />

        <div className="step1">
          <h4>Facebook</h4>
          Lorem ipsum dolor sit amet <br /> consectetur adipisicing elit <br /> Neque quidem
          labore officiis
        </div>

        <div className="step1">
          <h4>Instagram</h4>
          Lorem ipsum dolor sit amet <br /> consectetur adipisicing elit <br /> Neque quidem
          labore officiis.
        </div>
      </div>

      <div className="part">
        <p>
          Lorem ipsum dolor sit, amet consectetur adipisicing elit. Odit eaque
          quidem voluptate ipsa <br /> dicta illum deleniti ex reiciendis eligendi
          sapiente. Quam recusandae modi cum at nulla ea <br /> expedita quae rerum.
        </p>

        <div className="amino">
          <div className="salmao">
            <i className="fa-solid fa-star"></i> trustpilot
            <i className="fa-solid fa-star"></i>
            <i className="fa-solid fa-star"></i>
            <i className="fa-solid fa-star"></i>
            <i className="fa-solid fa-star"></i>
            <i className="fa-solid fa-star"></i>
          </div>

          <div className="medo">
            <img src={img} alt="MOHA JR" />
            <h6>MOHA JR</h6>
          </div>
        </div>
      </div>

      <br />
      <br />
    </section>
  );
};

export default Main;
