import React from "react";
import { useNavigate } from "react-router";

export default function Protected() {
  const navigate = useNavigate();

  const user = {
    name: "shaurya",
  };

  if (!user) {
    return <div>sorry cant show that </div>;
  }

  setTimeout(() => {
    navigate("/about");
  }, 10000);
  return <div>Protected content </div>;
}
