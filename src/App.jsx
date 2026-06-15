import Navbar from "./components/Navbar";
import Slider from "./components/slider";
import Footer from "./components/footer";
import Login from "./components/Login";
import CreatePost from "./components/CreatePost";
import PostCard from "./components/PostCard";
import { useState } from "react";
import Postprovider from "./store/post-list-store";

function App() {
  
const [data, setdata]=useState("Home");
  return (
    <>
    <Postprovider>
      <Navbar />

      <div style={{ display: "flex" }}>
        <Slider
  selectdata={data}
  setselect={setdata}
/>
        <div style={{ flex: 1, padding: "20px" }}>
          <h1>Main Content</h1>

          
{data==='Home' ?( <Login /> ):(<CreatePost />) }
          

            <PostCard />
          
        </div>
      </div>

      <Footer />
      </Postprovider>
    </>
  );
}

export default App;