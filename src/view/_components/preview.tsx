import Img1 from "@/assets/images/product-1.png";
import Img2 from "@/assets/images/product-2.png";
import Img3 from "@/assets/images/product-3.png";
import Img4 from "@/assets/images/product-4.jpg";

export default function Preview() {
  return (
    <section className="preview-area">
      <div className="example" data-type="upload">
        <div className="icon">
          <span className="material-symbols-outlined">add_to_drive</span>
        </div>
        <span className="label">Drive</span>
        <div className="icon">
          <span className="material-symbols-outlined">upload</span>
        </div>
      </div>
      <div className="example" data-type="fab">
        <div className="icon">
          <span className="material-symbols-outlined">add</span>
        </div>
        <div className="icon">
          <span className="material-symbols-outlined">check_box</span>
        </div>
        <div className="icon">
          <span className="material-symbols-outlined">mic</span>
        </div>
        <div className="icon">
          <span className="material-symbols-outlined">brush</span>
        </div>
        <div className="icon">
          <span className="material-symbols-outlined">photo_camera</span>
        </div>
      </div>
      <div className="example" data-type="products">
        <img src={Img1} alt="product 1" />
        <img src={Img3} alt="product 2" />
        <img src={Img2} alt="product 3" />
      </div>
      <div className="example" data-type="product">
        <img src={Img4} alt="product 4" />
        <div className="content">
          <div className="info">
            <h4 className="name">Rectangular Sunglasses</h4>
            <p className="price">169.00 MAD</p>
          </div>
          <button>
            <span className="material-symbols-outlined">add</span>Add
          </button>
        </div>
      </div>
    </section>
  );
}
