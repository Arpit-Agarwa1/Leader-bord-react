import React from "react";
import { MdDelete } from "react-icons/md";

export default function List({
  data,
  handelDelete,
  handelIncrease,
  handelDecrease,
}) {
  return (
    <div>
      <ul>
        {data.map((obj) => {
          return (
            <li key={obj.id} className="list">
              <span>{obj.name}</span>
              <span>{obj.country}</span>
              <span>{obj.score}</span>
              <span>
                <MdDelete
                  onClick={() => {
                    handelDelete(obj.id);
                  }}
                  className="delete"
                />
              </span>
              <span
                onClick={() => {
                  handelIncrease(obj.id);
                }}
                className="increase"
              >
                +5
              </span>
              <span
                onClick={() => {
                  handelDecrease(obj.id);
                }}
                className="decrease"
              >
                -5
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
