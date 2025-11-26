import img4 from '../assets/img4.png'; // adjust path if needed
import img from '../assets/img.png';       // adjust path if needed

const Aside = () => {
  return (
    <section>

      <div className="paragra2">
        <h1>Manage Simply</h1>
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

      <div className="facedi">
        <div className="faceiv">
          <h4>Facebook</h4>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Neque quidem
          labore officiis tenetur beatae inventore sint velit
        </div>

        <div className="faceiv">
          <h4>Instagram</h4>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Neque quidem
          labore officiis tenetur beatae inventore sint velit
        </div>
      </div>

      <div className="photo">
        <img src={img4} alt="Manage Simply" />
      </div>

      <div className="partie1">
        <p>
          Lorem ipsum dolor sit, amet consectetur adipisicing elit. Odit eaque
          quidem voluptate ipsa dicta illum deleniti ex reiciendis eligendi
          sapiente. Quam recusandae modi cum at nulla ea expedita quae rerum.
        </p>

        <div className="amine1">
          <div className="med1">
            <img src={img} alt="MOHA JR" />
            <h6>MOHA JR</h6>
          </div>
          <div className="moha">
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
      <br />

    </section>
  );
};

export default Aside;
