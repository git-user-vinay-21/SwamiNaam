// // // ============================================================================================================================
// // // ========================================================== Dynamic code =====================================================
// // // ============================================================================================================================
// import React, { useEffect, useState } from "react";
// import "./BlogPage.css";
// import axios from "axios";

// // /* assets images import */
// import heroImg from "../../assets/images/turmericBG.jpg";
// import B1 from "../../assets/images/blog1.jpeg";
// import B2 from "../../assets/images/Gemini_311x211.jpg";
// import B3 from "../../assets/images/blog3.jpeg";
// import B4 from "../../assets/images/blog4.jpg";
// import B5 from "../../assets/images/blog5.jpg";
// import B6 from "../../assets/images/blog6.jpg";

// // /* default static blogs */
// // const defaultBlogs = [
// //   {
// //     title: "turmeric fingers",
// //     text: "Turmeric fingers are the dried primary rhizomes of the turmeric plant, used as a raw form for grinding into turmeric powder and for medicinal purposes.",
// //     img: B1,
// //   },
// //   {
// //     title: "turmeric blub",
// //     text: "Turmeric bulb is the fresh underground rhizome of the turmeric plant, used in cooking, natural medicine, and for making turmeric powder.",
// //     img: B2,
// //   },
// //   {
// //     title: "turmeric powder",
// //     text: "Turmeric powder is a bright yellow spice made from dried and ground turmeric root, commonly used in cooking, medicine, and skincare.",
// //     img: B3,
// //   },
// //   {
// //     title: "tumeric bits",
// //     text: "Turmeric bits are small pieces of dried turmeric root used for cooking, herbal remedies, and natural coloring.",
// //     img: B4,
// //   },
// //   {
// //     title: "Weight Loss",
// //     text: "Combine cardio and strength for fat loss.",
// //     img: B5,
// //   },
// //   {
// //     title: "Fitness Lifestyle",
// //     text: "Fitness is a lifelong commitment.",
// //     img: B6,
// //   },
// // ];

// function BlogPage() {
//   const [blogData, setBlogData] = useState([]);
//   const [loding, setLoading] = useState(true);

//   const API_BASE = import.meta.env.VITE_API_BASE_URL;
//   const DOMAIN = import.meta.env.VITE_DOMAIN_NAME;

//   useEffect(() => {
//     const fetchBlogs = async () => {
//       if (!API_BASE) return;

//       try {
//         const res = await axios.get(`${API_BASE}/blogs?domainName=${DOMAIN}`);
//         const blogs = res.data?.data || [];
//         setBlogData(blogs);
//       } catch (err) {
//         console.error("Blog API Error:", err);
//       } finally {
//         setLoading(false);
//       }
//     };
//     // 9️⃣ Call fetch function
//     fetchBlogs();
//   }, [API_BASE, DOMAIN]);

//   return (
//     <>
//       {/* HERO */}
//       <section
//         className="blog-hero"
//         style={{ backgroundImage: `url(${heroImg})` }}
//       >
//         <div className="hero-overlay">
//           <p className="breadcrumb">HOME / BLOGS</p>
//           <h1>BLOGS</h1>
//         </div>
//       </section>

//       {/* MIDDLE SECTION */}
//       {/* <section className="middle-section">
//         <div className="right">
//           <div className="R-blog-card">
//             <h1>COntent</h1>
//             <p></p>
//           </div>
//           <div className="L-blog-card">
//             <h1>COntent</h1>
//             <p></p>
//           </div>
//         </div>
//       </section> */}

//       {/* BLOG CARDS */}
//       <div className="blog">
//         {blogData.map((item, index) => (
//           <section
//             key={index}
//             className={`blog-section ${index % 2 !== 0 ? "reverse" : ""}`}
//           >
//             <div className="blog-text">
//               <h2>{item.title}</h2>
//               <p>{item.short_description || item.content}</p>
//             </div>

//             <div className="blog-image">
//               <img src={item.image} alt={item.title} />
//             </div>
//           </section>
//         ))}
//       </div>
//     </>
//   );
// }

// export default BlogPage;

// ========================================================== Static code =====================================================
// ============================================================================================================================
import React from "react";
import "./BlogPage.css";

// // /* assets images import */
import heroImg from "../../assets/images/turmericBG.jpg";
import B1 from "../../assets/images/blog1.jpeg";
import B2 from "../../assets/images/Gemini_311x211.jpg";
import B3 from "../../assets/images/blog3.jpeg";
import B4 from "../../assets/images/blog4.jpg";
import B5 from "../../assets/images/blog5.jpg";
import B6 from "../../assets/images/blog6.jpg";

const blogData = [
  {
    title: "Strength Training",
    text: "Build muscle and increase power with daily workouts.",
    img: B1,
  },
  {
    title: "Healthy Diet",
    text: "Proper nutrition improves recovery and performance.",
    img: B2,
  },
  {
    title: "Cardio Workout",
    text: "Cardio helps burn fat and boosts stamina.",
    img: B3,
  },
  {
    title: "Gym Motivation",
    text: "Consistency is the key to fitness success.",
    img: B4,
  },
  {
    title: "Weight Loss",
    text: "Combine cardio and strength for fat loss.",
    img: B5,
  },
  {
    title: "Fitness Lifestyle",
    text: "Fitness is a lifelong commitment.",
    img: B6,
  },
];

function BlogPage() {
  return (
    <>
      {/* ==================================== HERO SECTION ==================================== */}
      <section
        className="blog-hero"
        style={{ backgroundImage: `url(${heroImg})` }}
      >
        {/* TOP SVG DIVIDER */}
        <div className="svg-top">
          <svg viewBox="0 0 1440 120" preserveAspectRatio="none">
            <path
              d="M0,40 C120,80 240,0 360,30 C480,60 600,10 720,40 
           C840,70 960,20 1080,40 C1200,60 1320,10 1440,40 
           L1440,0 L0,0 Z"
              fill="#ffffff"
            />
          </svg>
        </div>

        <div className="hero-overlay">
          <p className="breadcrumb">HOME / BLOGS</p>
          <h1>BLOGS</h1>
        </div>

        {/* BOTTOM TORN SVG */}
        <div className="svg-bottom">
          <svg viewBox="0 0 1440 120" preserveAspectRatio="none">
            <path
              d="M0,60 C120,20 240,90 360,50 C480,10 600,80 720,40 
         C840,0 960,70 1080,30 C1200,0 1320,80 1440,40 
         L1440,120 L0,120 Z"
              fill="#e9e9e9"
            />
          </svg>
        </div>
      </section>

      {/* ======================= MIDDLE-SECTION-2 ====================================== */}

      <section className="middle-section">
        <div className="right">
          <div className="R-blog-card">
            <h1>COntent</h1>
            <p></p>
          </div>
          <div className="L-blog-card">
            <h1>COntent</h1>
            <p></p>
          </div>
        </div>
      </section>
      
      {/* ======================================= Blog-Card-Section ======================================= */}
      <div className="blog">
        {blogData.map((item, index) => (
          <section
            key={index}
            className={`blog-section ${index % 2 !== 0 ? "reverse" : ""}`}
          >
            {/* TEXT */}
            <div className="blog-text">
              <h2>{item.title}</h2>
              <p>{item.text}</p>
            </div>

            {/* IMAGE */}
            <div className="blog-image">
              <img src={item.img} alt={item.title} />
            </div>
          </section>
        ))}
      </div>
    </>
  );
}

export default BlogPage;
