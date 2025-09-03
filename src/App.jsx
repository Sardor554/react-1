import image from "./assets/image.png";
import image2 from "./assets/image copy.png";
import image3 from "./assets/image copy 2.png";
import image4 from "./assets/image copy 3.png";
import image5 from "./assets/image copy 4.png";
import image6 from "./assets/image copy 5.png";
import image7 from "./assets/image copy 6.png";
const App = () => {
  return (
    <div>
      <header>
        <div className="container">
          <img src={image} className="logo" alt="Example" />
          <nav>
            <a href="#">Home</a>
            <a href="#">Features</a>
            <a href="#">Community</a>
            <a href="#">Blog</a>
            <a href="#">Pricing</a>
            <button className="btn">Register Now</button>
          </nav>
        </div>
      </header>
      <section id="hero">
        <div className="container">
          <div>
            <h2>Lessons and insights  <br /><span style={{color: "#4CAF4F"}}>from 8 years</span></h2>
            <p>Where to grow your business as a photographer: site or social media?</p>
            <button className="btn2">Register</button>
          </div>

          <img src={image2} className="img" alt="" />
        </div>
      </section>
      <section id="hero2">
        <div className="container">
          <h3>Our Clients</h3>
          <p>We have been working with some Fortune 500+ clients</p>
          <img src={image3} alt="" />
        </div>
      </section>

      <section id="hero3">
          <h4>Manage your entire community <br />
           in a single system</h4>
           <div className="container">
            <div className="box">
              <img src={image5} alt="" />
              <h5>Membership <br />
               Organisations</h5>
               <p>Our membership management <br />
              software provides full automation of <br />
              membership renewals and payments</p>
            </div>
            
            <div className="box">
              <img src={image6} alt="" />
              <h5>National <br />
               Associations</h5>
               <p>Our membership management <br />
              software provides full automation of <br />
              membership renewals and payments</p>
            </div>

            <div className="box">
              <img src={image7} alt="" />
              <h5>Clubs And <br />
                Groups </h5>
               <p>Our membership management <br />
              software provides full automation of <br />
              membership renewals and payments</p>
            </div>
           </div>
      </section>

      <section id="hero4">
        <div className="container">
          <img src={image4} alt="" />
          <div className="text">
            <h3>The unseen of spending three <br /> years at Pixelgrade</h3>
            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed sit amet justo ipsum. Sed accumsan quam vitae est varius fringilla. Pellentesque placerat vestibulum lorem sed porta. Nullam mattis tristique iaculis. Nullam pulvinar sit amet risus pretium auctor. Etiam quis massa pulvinar, aliquam quam vitae, tempus sem. Donec elementum pulvinar odio.</p>
            <button className="btn3">Learn More</button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default App;
