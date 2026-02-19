import React from "react";


const Link = ({ route }) => {
  return (
    <nav>
      <ul>
        <li className="hover:bg-white hover:text-bla font-bold hover:text-amber-900">
          <a href={route.path}>{route.name}</a>
        </li>
      </ul>
    </nav>
  );
};

export default Link;
