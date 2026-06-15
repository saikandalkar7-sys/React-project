import {useState,useContext} from "react";
import {Postlist} from "../store/post-list-store";
export default function CreatePost() {
  const {addpost } =useContext(Postlist);
  const [newtitle,settitle] =useState("");
  const [newuser,setuser] =useState("");
  const [newtag,settag] =useState("");
  const [newbody,setbody] =useState("");
  const handle=(e)=>{
    e.preventDefault();

    const newpost={
      id:Date.now().toString(),
      userid:newuser,
      title:newtitle,
      body:newbody,
      tags: newtag.split(","),
      reaction:0,
    }
    addpost(newpost);

    settitle("");
    settag("");
    setbody("");
    setuser("");
  }
  return (
    <div className="create-post">
      <h2>Create Post</h2>
< form  onSubmit={handle}>
      <input
        type="text"
        placeholder="Enter Post Title"
        onChange={(e)=>settitle(e.target.value)}
      />

      <textarea
        placeholder="Enter Post Content"
        rows="4"
       onChange={(e)=>setbody(e.target.value)}
      ></textarea>
<input
        type="text"
        placeholder="user"
        onChange={(e)=>setuser(e.target.value)}
      />
      <input
        type="text"
        placeholder="user"
       onChange={(e)=>settag(e.target.value)}
      />
      
      <button type="submit">Create Post</button>
      </form>
    </div>
  );
}