import { createContext, useReducer } from "react";

export const Postlist = createContext({
  listpost: [],
  addpost: () => {},
  deletepost: () => {},
  r: () => {},
  dislike: () =>{},
});

const postlistreducer = (currpostlist, action) => {
  if (action.type === "add") {
    return [...currpostlist, action.payload];
  }

  else if (action.type === "del") {
    return currpostlist.filter(
      (post) => post.id !== action.payload
    );
  }

  else if (action.type === "react") {
    return currpostlist.map((post) =>
      post.id === action.payload
        ? {
            ...post,
            reaction: 1,
          }
        : post
    );
  }
else if (action.type === "dislike") {
    return currpostlist.map((post) =>
      post.id === action.payload
        ? {
            ...post,
           reaction: 0,
          }
        : post
    );
  }
  return currpostlist;
};

const Postprovider = ({ children }) => {
  const [postlist, dispatch] = useReducer(
    postlistreducer,
    default_post
  );

  const addpost = (data) => {
    dispatch({
      type:"add",
      payload:data,
    });
  };

  const deletepost = (id) => {
    dispatch({
      type: "del",
      payload: id,
    });
  };

  const r = (id) => {
    dispatch({
      type: "react",
      payload: id,
    });
  };
const dislike =(id)=>{
  dispatch({
    type:"dislike",
    payload:id,
  })
}
  return (
    <Postlist.Provider
      value={{
        listpost: postlist,
        addpost: addpost,
        deletepost: deletepost,
        r: r,
        dislike:dislike,
      }}
    >
      {children}
    </Postlist.Provider>
  );
};

const default_post = [
  {
    id: "1",
    title: "Going to Mumbai",
    body: "Hi friends, I am going to Mumbai for my vacation.",
    reaction: 0,
    userid: "user-9",
    tags: ["travel", "vacation", "mumbai"],
  },
  {
    id: "2",
    title: "Learning React",
    body: "Today I learned about useState and useEffect hooks in React.",
    reaction: 0,
    userid: "user-1",
    tags: ["react", "javascript", "frontend"],
  },
];

export default Postprovider;