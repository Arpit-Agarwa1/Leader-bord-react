import React, { useEffect, useState } from "react";
import Form from "./Form";
import "./App.css";
import List from "./List";

export default function App() {
  const [input, setInput] = useState({
    fname: "",
    lname: "",
    country: "",
    score: "",
  });

  const [data, addData] = useState([]);

  function handelChange(e) {
    const { name, value } = e.target;
    setInput({ ...input, [name]: value });

    // if(e.target.name==="fname")
    // {
    //   setInput({...input,fname:e.target.value})
    // }
    // if(e.target.name==="lname")
    //   {
    //     setInput({...input,lname:e.target.value})
    //   }
  }

  function handelSubmit(e) {
    e.preventDefault();
    addData([
      ...data,
      {
        id: Date.now(),
        name: input.fname + "  " + input.lname,
        country: input.country,
        score: Number(input.score),
      },
    ]);
  }

  function handelDecrease(idToDec) {
    addData(
      data.map((obj) => {
        if (obj.id === idToDec) {
          return { ...obj, score: obj.score - 5 };
        } else {
          return obj;
        }
      })
    );
  }
  function handelIncrease(idToinc) {
    addData(
      data.map((obj) => {
        if (obj.id === idToinc) {
          return { ...obj, score: obj.score + 5 };
        } else {
          return obj;
        }
      })
    );
  }
  function handelDelete(idToDelete) {
    console.log("magic");
    addData(
      data.filter((obj) => {
        return obj.id != idToDelete;
      })
    );
  }

  const [sorted, setSorted] = useState([]);

  function sortData() {
    const temp = [...data];
    setSorted(
      temp.sort((a, b) => {
        return b.score - a.score;
      })
    );
  }

  useEffect(() => {
    sortData();
  }, [data]);

  // console.log(data);
  return (
    <div>
      <Form
        handelSubmit={handelSubmit}
        input={input}
        handelChange={handelChange}
      />

      <List
        data={sorted}
        handelDelete={handelDelete}
        handelIncrease={handelIncrease}
        handelDecrease={handelDecrease}
      />
    </div>
  );
}
