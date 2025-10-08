import './App.css'
import logo1 from "./assets/Group 20.png"
import logo2 from "./assets/Intersect.png"
import logo3 from "./assets/pngwing 4.svg"
import logo4 from "./assets/Fattoush salad.png"
import logo5 from "./assets/fi-sr-star.svg"
import logo6 from "./assets/Mask group.png"
import logo7 from "./assets/fi-rr-salad.svg"
import logo8 from "./assets/pngwing 6.svg"
import logo9 from "./assets/pngwing 3.svg"
import logo10 from "./assets/pngwing 7.svg"
import logo11 from "./assets/fi-rr-time-fast.svg"
import logo12 from "./assets/fi-rr-shopping-cart-check.svg"
import logo13 from "./assets/fi-rr-gift.svg"
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/scrollbar';
import {  Pagination, FreeMode } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';

function App() {



  return (
    <div>
      <header style={{ marginTop: "40px" }}>
        <div style={{ maxWidth: "1300px", margin: "0 auto" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <img src={logo1} alt="" />
            <div style={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
              <ul style={{ display: "flex", gap: "60px" }}>
                <li style={{ listStyle: "none", fontSize: "20px", fontWeight: "500" }}><span style={{ color: "#39DB4A" }}>Home</span></li>
                <li style={{ listStyle: "none", fontSize: "20px", fontWeight: "500" }}>Menu</li>
                <li style={{ listStyle: "none", fontSize: "20px", fontWeight: "500" }}>Services</li>
                <li style={{ listStyle: "none", fontSize: "20px", fontWeight: "500" }}>Offers</li>
              </ul>
            </div>
            <button style={{ color: "#FFFFFF", fontSize: "20px", fontWeight: "500", borderRadius: "40px", width: "180px", height: "60px", border: "none", backgroundColor: "#39DB4A" }}>Contact</button>
          </div>
        </div>
      </header>
      <main>
        <section style={{ paddingBottom: "200px" }}>
          <div style={{ maxWidth: "1300px", margin: "0 auto" }}>
            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between" }}>
              <div style={{ width: "600px", paddingTop: "180px" }}>
                <h1 style={{ fontSize: "62px", fontWeight: "800" }}>Dive into Delights Of Delectable <span style={{ color: "#39DB4A" }}>Food</span></h1>
                <p style={{ fontSize: "26px", fontWeight: "500", color: "#4A4A4A", paddingTop: "30px" }}>Where Each Plate Weaves a Story of Culinary Mastery and Passionate Craftsmanship</p>
                <div style={{ display: "flex", alignItems: "center", gap: "35px" }}>
                  <button style={{ color: "#FFFFFF", fontSize: "26px", fontWeight: "600", border: "none", borderRadius: "40px", backgroundColor: "#39DB4A", width: "230px", height: "80px", boxShadow: " -2px 22px 38px 0px #8EFF9A80", marginTop: "60px" }}>Order Now</button>
                  <h1 style={{ paddingTop: "60px", color: "#4D4D4D", fontSize: "26px", fontWeight: "600" }}>Watch Video</h1>
                </div>
              </div>
              <div>
                <img style={{ width: "600px" }} src={logo2} alt="" />
              </div>
            </div>
          </div>
        </section>
        <section>
          <div style={{ width: "1300px", margin: "0 auto" }}>
            <div >
              <h2 style={{ color: "#FF6868", textAlign: "center" }}>Customer Favorites</h2>
              <h1 style={{ fontSize: "60px", fontWeight: "700", textAlign: "center" }}>Popular Categories</h1>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <div style={{ width: "300px", height: "300px", borderRadius: "40px", boxShadow: " 2px 10px 30px 0px #0000001A", marginTop: "70px", display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column" }}>
                  <div style={{ borderRadius: "50%", backgroundColor: "#C1F1C6", width: "150px", height: "150px", textAlign: "center", margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "center", }}>
                    <img src={logo3} alt="" />
                  </div>
                  <h2>Main Dish</h2>
                  <p>(86 dishes)</p>
                </div>
                <div style={{ width: "300px", height: "300px", borderRadius: "40px", boxShadow: " 2px 10px 30px 0px #0000001A", marginTop: "70px", display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column" }}>
                  <div style={{ borderRadius: "50%", backgroundColor: "#C1F1C6", width: "150px", height: "150px", textAlign: "center", margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "center", }}>
                    <img src={logo8} alt="" />
                  </div>
                  <h2>Break Fast</h2>
                  <p>(12 break fast)</p>
                </div>
                <div style={{ width: "300px", height: "300px", borderRadius: "40px", boxShadow: " 2px 10px 30px 0px #0000001A", marginTop: "70px", display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column" }}>
                  <div style={{ borderRadius: "50%", backgroundColor: "#C1F1C6", width: "150px", height: "150px", textAlign: "center", margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "center", }}>
                    <img src={logo9} alt="" />
                  </div>
                  <h2>Dessert</h2>
                  <p>(48 dessert)</p>
                </div>
                <div style={{ width: "300px", height: "300px", borderRadius: "40px", boxShadow: " 2px 10px 30px 0px #0000001A", marginTop: "70px", display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column" }}>
                  <div style={{ borderRadius: "50%", backgroundColor: "#C1F1C6", width: "150px", height: "150px", textAlign: "center", margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "center", }}>
                    <img src={logo10} alt="" />
                  </div>
                  <h2>Browse All</h2>
                  <p>(255 Items)</p>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section style={{ marginTop: "200px" }}>
          <div style={{ maxWidth: "1300px", margin: "0 auto" }}>
            <div>
              <h2 style={{ color: "#FF6868" }}>SPECIAL DISHES</h2>
              <h1 style={{ width: "500px", fontSize: "60px", fontWeight: "700" }}>Standout Dishes From Our Menu</h1>
              <div>



                <Swiper
                  modules={[FreeMode, Pagination]}
                  spaceBetween={50}
                  slidesPerView={3}
                  navigation
                  pagination={{ clickable: true }}
                  scrollbar={{ draggable: true }}
                  onSwiper={(swiper) => console.log(swiper)}
                  onSlideChange={() => console.log('slide change')}
                >
                  <SwiperSlide>
                    <div  style={{ width: "420px", height: "500px", boxShadow: "2px 9px 42px 0px #00000014", borderRadius: "40px", marginTop: "70px" }} className="swiper-slide">
                      <img style={{ paddingLeft: "70px", paddingTop: "20px" }} src={logo4} alt="" />
                      <h2 style={{ paddingLeft: "65px", paddingTop: "10px", fontSize: "30px" }}>Fattoush salad</h2>
                      <p style={{ paddingLeft: "65px", paddingTop: "10px" }}>Descsription of the item</p>
                      <div style={{ display: "flex", paddingTop: "60px", justifyContent: "space-around", alignItems: "center" }}>
                        <p style={{ fontSize: "30px", fontWeight: "600" }}>$24.00</p>
                        <p style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "10px", fontSize: "24px", fontWeight: "600", color: "#454545" }}> <img src={logo5} alt="" /> 4.9</p>
                      </div>
                    </div>
                  </SwiperSlide>
                  <SwiperSlide>
                    <div  style={{ width: "420px", height: "500px", boxShadow: "2px 9px 42px 0px #00000014", borderRadius: "40px", marginTop: "70px" }} className="swiper-slide">
                      <img style={{ paddingLeft: "70px", paddingTop: "20px" }} src={logo4} alt="" />
                      <h2 style={{ paddingLeft: "65px", paddingTop: "10px", fontSize: "30px" }}>Fattoush salad</h2>
                      <p style={{ paddingLeft: "65px", paddingTop: "10px" }}>Descsription of the item</p>
                      <div style={{ display: "flex", paddingTop: "60px", justifyContent: "space-around", alignItems: "center" }}>
                        <p style={{ fontSize: "30px", fontWeight: "600" }}>$24.00</p>
                        <p style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "10px", fontSize: "24px", fontWeight: "600", color: "#454545" }}> <img src={logo5} alt="" /> 4.9</p>
                      </div>
                    </div>
                  </SwiperSlide>
                  <SwiperSlide>
                    <div  style={{ width: "420px", height: "500px", boxShadow: "2px 9px 42px 0px #00000014", borderRadius: "40px", marginTop: "70px" }} className="swiper-slide">
                      <img style={{ paddingLeft: "70px", paddingTop: "20px" }} src={logo4} alt="" />
                      <h2 style={{ paddingLeft: "65px", paddingTop: "10px", fontSize: "30px" }}>Fattoush salad</h2>
                      <p style={{ paddingLeft: "65px", paddingTop: "10px" }}>Descsription of the item</p>
                      <div style={{ display: "flex", paddingTop: "60px", justifyContent: "space-around", alignItems: "center" }}>
                        <p style={{ fontSize: "30px", fontWeight: "600" }}>$24.00</p>
                        <p style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "10px", fontSize: "24px", fontWeight: "600", color: "#454545" }}> <img src={logo5} alt="" /> 4.9</p>
                      </div>
                    </div>
                  </SwiperSlide>
                  <SwiperSlide>    <div  style={{ width: "420px", height: "500px", boxShadow: "2px 9px 42px 0px #00000014", borderRadius: "40px", marginTop: "70px" }} className="swiper-slide">
                    <img style={{ paddingLeft: "70px", paddingTop: "20px" }} src={logo4} alt="" />
                    <h2 style={{ paddingLeft: "65px", paddingTop: "10px", fontSize: "30px" }}>Fattoush salad</h2>
                    <p style={{ paddingLeft: "65px", paddingTop: "10px" }}>Descsription of the item</p>
                    <div style={{ display: "flex", paddingTop: "60px", justifyContent: "space-around", alignItems: "center" }}>
                      <p style={{ fontSize: "30px", fontWeight: "600" }}>$24.00</p>
                      <p style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "10px", fontSize: "24px", fontWeight: "600", color: "#454545" }}> <img src={logo5} alt="" /> 4.9</p>
                    </div>
                  </div></SwiperSlide>
                  <SwiperSlide>    <div  style={{ width: "420px", height: "500px", boxShadow: "2px 9px 42px 0px #00000014", borderRadius: "40px", marginTop: "70px" }} className="swiper-slide">
                    <img style={{ paddingLeft: "70px", paddingTop: "20px" }} src={logo4} alt="" />
                    <h2 style={{ paddingLeft: "65px", paddingTop: "10px", fontSize: "30px" }}>Fattoush salad</h2>
                    <p style={{ paddingLeft: "65px", paddingTop: "10px" }}>Descsription of the item</p>
                    <div style={{ display: "flex", paddingTop: "60px", justifyContent: "space-around", alignItems: "center" }}>
                      <p style={{ fontSize: "30px", fontWeight: "600" }}>$24.00</p>
                      <p style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "10px", fontSize: "24px", fontWeight: "600", color: "#454545" }}> <img src={logo5} alt="" /> 4.9</p>
                    </div>
                  </div></SwiperSlide>
                  <SwiperSlide>    <div  style={{ width: "420px", height: "500px", boxShadow: "2px 9px 42px 0px #00000014", borderRadius: "40px", marginTop: "70px" }} className="swiper-slide">
                    <img style={{ paddingLeft: "70px", paddingTop: "20px" }} src={logo4} alt="" />
                    <h2 style={{ paddingLeft: "65px", paddingTop: "10px", fontSize: "30px" }}>Fattoush salad</h2>
                    <p style={{ paddingLeft: "65px", paddingTop: "10px" }}>Descsription of the item</p>
                    <div style={{ display: "flex", paddingTop: "60px", justifyContent: "space-around", alignItems: "center" }}>
                      <p style={{ fontSize: "30px", fontWeight: "600" }}>$24.00</p>
                      <p style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "10px", fontSize: "24px", fontWeight: "600", color: "#454545" }}> <img src={logo5} alt="" /> 4.9</p>
                    </div>
                  </div></SwiperSlide>
                  <SwiperSlide>    <div  style={{ width: "420px", height: "500px", boxShadow: "2px 9px 42px 0px #00000014", borderRadius: "40px", marginTop: "70px" }} className="swiper-slide">
                    <img style={{ paddingLeft: "70px", paddingTop: "20px" }} src={logo4} alt="" />
                    <h2 style={{ paddingLeft: "65px", paddingTop: "10px", fontSize: "30px" }}>Fattoush salad</h2>
                    <p style={{ paddingLeft: "65px", paddingTop: "10px" }}>Descsription of the item</p>
                    <div style={{ display: "flex", paddingTop: "60px", justifyContent: "space-around", alignItems: "center" }}>
                      <p style={{ fontSize: "30px", fontWeight: "600" }}>$24.00</p>
                      <p style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "10px", fontSize: "24px", fontWeight: "600", color: "#454545" }}> <img src={logo5} alt="" /> 4.9</p>
                    </div>
                  </div></SwiperSlide>
                  <SwiperSlide>    <div  style={{ width: "420px", height: "500px", boxShadow: "2px 9px 42px 0px #00000014", borderRadius: "40px", marginTop: "70px" }} className="swiper-slide">
                    <img style={{ paddingLeft: "70px", paddingTop: "20px" }} src={logo4} alt="" />
                    <h2 style={{ paddingLeft: "65px", paddingTop: "10px", fontSize: "30px" }}>Fattoush salad</h2>
                    <p style={{ paddingLeft: "65px", paddingTop: "10px" }}>Descsription of the item</p>
                    <div style={{ display: "flex", paddingTop: "60px", justifyContent: "space-around", alignItems: "center" }}>
                      <p style={{ fontSize: "30px", fontWeight: "600" }}>$24.00</p>
                      <p style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "10px", fontSize: "24px", fontWeight: "600", color: "#454545" }}> <img src={logo5} alt="" /> 4.9</p>
                    </div>
                  </div></SwiperSlide>
                  <SwiperSlide>    <div  style={{ width: "420px", height: "500px", boxShadow: "2px 9px 42px 0px #00000014", borderRadius: "40px", marginTop: "70px" }} className="swiper-slide">
                    <img style={{ paddingLeft: "70px", paddingTop: "20px" }} src={logo4} alt="" />
                    <h2 style={{ paddingLeft: "65px", paddingTop: "10px", fontSize: "30px" }}>Fattoush salad</h2>
                    <p style={{ paddingLeft: "65px", paddingTop: "10px" }}>Descsription of the item</p>
                    <div style={{ display: "flex", paddingTop: "60px", justifyContent: "space-around", alignItems: "center" }}>
                      <p style={{ fontSize: "30px", fontWeight: "600" }}>$24.00</p>
                      <p style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "10px", fontSize: "24px", fontWeight: "600", color: "#454545" }}> <img src={logo5} alt="" /> 4.9</p>
                    </div>
                  </div></SwiperSlide>
                  <SwiperSlide>    <div  style={{ width: "420px", height: "500px", boxShadow: "2px 9px 42px 0px #00000014", borderRadius: "40px", marginTop: "70px" }} className="swiper-slide">
                    <img style={{ paddingLeft: "70px", paddingTop: "20px" }} src={logo4} alt="" />
                    <h2 style={{ paddingLeft: "65px", paddingTop: "10px", fontSize: "30px" }}>Fattoush salad</h2>
                    <p style={{ paddingLeft: "65px", paddingTop: "10px" }}>Descsription of the item</p>
                    <div style={{ display: "flex", paddingTop: "60px", justifyContent: "space-around", alignItems: "center" }}>
                      <p style={{ fontSize: "30px", fontWeight: "600" }}>$24.00</p>
                      <p style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "10px", fontSize: "24px", fontWeight: "600", color: "#454545" }}> <img src={logo5} alt="" /> 4.9</p>
                    </div>
                  </div></SwiperSlide>
                </Swiper>



              </div>
            </div>
          </div>
        </section>
        <section>
          <div style={{ maxWidth: "1300px", margin: "0 auto", }}>
            <div style={{ marginTop: "230px", display: "flex", justifyContent: "space-between", }}>
              <img style={{ width: "350px" }} src={logo6} alt="" />
              <div style={{ paddingTop: "100px" }}>
                <h2 style={{ color: "#FF6868" }}>TESTIMONIAL</h2>
                <h1 style={{ fontSize: "60px", fontWeight: "600", width: "600px", paddingTop: "20px" }}>
                  What Our Customers Say About Us
                </h1>
                <p style={{ width: "600px", color: "#555555", fontSize: "26px", paddingTop: "20px" }}>“I had the pleasure of dining at Foodi last night, and I'm still raving about the experience! The attention to detail in presentation and service was impeccable”</p>
                <p style={{ fontSize: "26px", fontWeight: "600", paddingTop: "20px" }}>Customer Feedback</p>
                <p style={{ display: "flex", paddingTop: "10px", color: "#454545", fontSize: "24px", fontWeight: "600" }}> <img src={logo5} alt="" /> 4.9 (18.6k Reviews)</p>
              </div>
            </div>
          </div>
        </section>
        <section>
          <div style={{ maxWidth: "1300px", margin: "0 auto" }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <div>
                <h3 style={{ color: "#FF6868", marginTop: "200px", fontSize: "20px", fontWeight: "700", paddingTop: "40px" }}>OUR STORY & SERVICES</h3>
                <h1 style={{ fontSize: "60px", fontWeight: "600", width: "600px" }}>Our Culinary Journey And Services</h1>
                <p style={{ color: "#555555", fontSize: "26px", fontWeight: "500", width: "600px", paddingTop: "40px" }}>Rooted in passion, we curate unforgettable dining experiences and offer exceptional services, blending culinary artistry with warm hospitality.</p>
                <button style={{ color: "#FFFFFF", fontWeight: "600", fontSize: "26px", width: "215px", height: "80px", borderRadius: "40px", backgroundColor: "#39DB4A", border: "none", marginTop: "40px" }}>Explore</button>
              </div>
              <div style={{ display: "flex", alignItems: "center", flexWrap: "wrap", rowGap: "40px", gap: "40px", justifyContent: "end", }} className='div'>
                <div style={{ width: "270px", height: "290px", boxShadow: "7px 12px 43px 0px #00000024", borderRadius: "30px", display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column", rowGap: "20px" }}>
                  <img style={{ display: "flex", alignItems: "center" }} src={logo7} alt="" />
                  <h1 style={{ fontSize: "24px", fontWeight: "700", color: "#5FE26C" }}>CATERING</h1>
                  <p style={{ fontSize: "20px", fontWeight: "600", color: "#90BD95", width: "200px", textAlign: "center" }}>Delight your guests with our flavors and  presentation</p>
                </div>
                <div style={{ width: "270px", height: "290px", boxShadow: "7px 12px 43px 0px #00000024", borderRadius: "30px", display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column", rowGap: "20px" }}>
                  <img style={{ display: "flex", alignItems: "center" }} src={logo11} alt="" />
                  <h1 style={{ fontSize: "24px", fontWeight: "700", color: "#5FE26C" }}>FAST DELIVERY</h1>
                  <p style={{ fontSize: "20px", fontWeight: "600", color: "#90BD95", width: "200px", textAlign: "center" }}>We deliver your order promptly to your door</p>
                </div>
                <div style={{ width: "270px", height: "290px", boxShadow: "7px 12px 43px 0px #00000024", borderRadius: "30px", display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column", rowGap: "20px" }}>
                  <img style={{ display: "flex", alignItems: "center" }} src={logo12} alt="" />
                  <h1 style={{ fontSize: "24px", fontWeight: "700", color: "#5FE26C" }}>ONLINE ORDERING</h1>
                  <p style={{ fontSize: "20px", fontWeight: "600", color: "#90BD95", width: "200px", textAlign: "center" }}>Explore menu & order with ease using our Online Ordering </p>
                </div>
                <div style={{ width: "270px", height: "290px", boxShadow: "7px 12px 43px 0px #00000024", borderRadius: "30px", display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column", rowGap: "20px" }}>
                  <img style={{ display: "flex", alignItems: "center" }} src={logo13} alt="" />
                  <h1 style={{ fontSize: "24px", fontWeight: "700", color: "#5FE26C" }}>GIFT CARDS</h1>
                  <p style={{ fontSize: "20px", fontWeight: "600", color: "#90BD95", width: "200px", textAlign: "center" }}>Give the gift of exceptional dining with Foodi Gift Cards</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <footer>
        <div style={{ maxWidth: "1300px", margin: "0 auto" }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", paddingTop: "300px" }}>
              <img src={logo1} alt="" />
              <h1 style={{ fontSize: "26px", fontWeight: "600" }}>Useful links</h1>
              <h1 style={{ fontSize: "26px", fontWeight: "600" }}>Main Menu</h1>
              <h1 style={{ fontSize: "26px", fontWeight: "600" }}>Contact Us</h1>
            </div>

            <div style={{ display: "flex", alignItems: "center", justifyContent: "end", gap: "250px" }}>
              <p style={{ fontSize: "24px", fontWeight: "500", color: "#555555", width: "230px", paddingTop: "45px" }}>Savor the artistry where every dish is a culinary masterpiece</p>
              <ul style={{ display: "flex", alignItems: "center", flexDirection: "column", rowGap: "20px", paddingTop: "45px" }}>
                <li style={{ color: "#555555", fontSize: "22px", fontWeight: "500", }}>About us</li>
                <li style={{ color: "#555555", fontSize: "22px", fontWeight: "500", }}>Events</li>
                <li style={{ color: "#555555", fontSize: "22px", fontWeight: "500", }}>Blogs</li>
                <li style={{ color: "#555555", fontSize: "22px", fontWeight: "500", }}>FAQ</li>
              </ul>
              <ul style={{ display: "flex", alignItems: "center", flexDirection: "column", rowGap: "20px", paddingTop: "45px" }}>
                <li style={{ color: "#555555", fontSize: "22px", fontWeight: "500", }}>Home</li>
                <li style={{ color: "#555555", fontSize: "22px", fontWeight: "500", }}>Offers</li>
                <li style={{ color: "#555555", fontSize: "22px", fontWeight: "500", }}>Menus</li>
                <li style={{ color: "#555555", fontSize: "22px", fontWeight: "500", }}>Reservation</li>
              </ul>
              <ul style={{ display: "flex", alignItems: "center", flexDirection: "column", rowGap: "20px", paddingTop: "45px" }}>
                <li style={{ color: "#555555", fontSize: "22px", fontWeight: "500", }}>example@email.com</li>
                <li style={{ color: "#555555", fontSize: "22px", fontWeight: "500", }}>+64 958 248 966</li>
                <li style={{ color: "#555555", fontSize: "22px", fontWeight: "500", }}>Social media</li>
              </ul>
            </div>
          </div>
        </div>
      </footer>

    </div>
  )
}

export default App;