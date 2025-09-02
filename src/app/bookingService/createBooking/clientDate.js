"use client";
import { useState, useEffect } from "react";

const ClientDate = ({ date }) => {
  const [formatted, setFormatted] = useState("");

  useEffect(() => {
    setFormatted(new Date(date).toLocaleString());
  }, [date]);

  return <>{formatted}</>;
};

export default ClientDate;
