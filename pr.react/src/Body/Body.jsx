import img5 from '../assets/img5.png'; 
import img from '../assets/img.png'; 

const Body = () => {
  return (
    <section>

      <div className="paragra1">
        <h1>Sell Anywhere</h1>
        <p>
          Lorem ipsum dolor sit amet consectetur, adipisicing elit. Facilis unde
          quaerat illum omnis odio voluptatem aspernatur quas eveniet excepturi
          reiciendis repellat, eum veritatis ratione officia, provident, porro
          mollitia error deleniti.
        </p>
        <button>
          Learn more <i className="fa-solid fa-arrow-right"></i>
        </button>
      </div>

      <div className="facediv">
        <div className="facei">
          <h4>Facebook</h4>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Neque quidem
          labore officiis tenetur beatae inventore sint velit
        </div>

        <div className="facei">
          <h4>Instagram</h4>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Neque quidem
          labore officiis tenetur beatae inventore sint velit
        </div>
      </div>

      <div className="photo2">
        <img src={img5} alt="" />
      </div>

      <div className="partie">
        <p>
          Lorem ipsum dolor sit, amet consectetur adipisicing elit. Odit eaque
          quidem voluptate ipsa dicta illum deleniti ex reiciendis eligendi
          sapiente. Quam recusandae modi cum at nulla ea expedita quae rerum.
        </p>

        <div className="amine">
          <div className="med">
            <img src={img} alt="" />
            <h6>MOHA JR</h6>
          </div>
          <div className="salmai">
            <i className="fa-solid fa-star"></i> trustpilot
            <i className="fa-solid fa-star"></i>
            <i className="fa-solid fa-star"></i>
            <i className="fa-solid fa-star"></i>
            <i className="fa-solid fa-star"></i>
            <i className="fa-solid fa-star"></i>
          </div>
        </div>
      </div>

      <br />
      <br />

    </section>
  );
};

export default Body;
