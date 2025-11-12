import React from "react";

export default function Form({ handelSubmit, input, handelChange }) {
  return (
    <div className="Form" onSubmit={handelSubmit}>
      <form action="">
        <input
          type="text"
          name="fname"
          value={input.fname}
          id=""
          placeholder=" First Name "
          onChange={handelChange}
        />
        <input
          type="text"
          name="lname"
          value={input.lname}
          id=""
          placeholder=" Last Name "
          onChange={handelChange}
        />
        <select
          name="country"
          value={input.country}
          id=""
          onChange={handelChange}
        >
          <option value="Select Country">Select Country</option>
          <option value="South Africa">South Africa</option>
          <option value="India">India</option>
          <option value="England">England</option>
          <option value="New Zealand">New Zealand</option>
        </select>
        <input
          type="number"
          name="score"
          value={input.score}
          id=""
          placeholder="Enter Your Score"
          onChange={handelChange}
        />
        <button type="submit">Add Score</button>
      </form>
    </div>
  );
}
