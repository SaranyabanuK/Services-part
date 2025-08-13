import React from "react";
import { useSelector } from "react-redux";
import type { RootState } from "../app/store";
import { motion } from "framer-motion";
import type { Variants } from "framer-motion";
import "./Services.css";

interface Service {
  id: number;
  title: string;
  description: string;
  icon: string;
}

const Services: React.FC = () => {
  const services = useSelector<RootState, Service[]>((state) => state.services);


// Animation variants properly typed
const leftVariant: Variants = {
  hidden: { opacity: 0, x: -100 },
  visible: { opacity: 1, x: 0 },
};

const rightVariant: Variants = {
  hidden: { opacity: 0, x: 100 },
  visible: { opacity: 1, x: 0 },
};

  return (
    <div className="services-container">
      {services.map((service, index) => (
        <motion.div
  key={service.id}
  className={`service-card ${index % 2 === 0 ? "left" : "right"}`}
  variants={index % 2 === 0 ? leftVariant : rightVariant}
  initial="hidden"
  whileInView="visible"
  viewport={{ once: true, amount: 0.3 }}
  transition={{ duration: 0.8 }}
>
  <img src={service.icon} alt={service.title} className="service-icon" />
  <h3>{service.title}</h3>
  <p>{service.description}</p>
</motion.div>
      ))}
    </div>
  );
};

export default Services;
