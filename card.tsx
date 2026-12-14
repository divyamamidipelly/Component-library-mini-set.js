import type { ReactNode } from "react";

type CardProps = {
  title: string;
  description: string;
  children?: ReactNode;
};

function Card({
  title,
  description,
  children
}: CardProps) {
  return (
    <div className="card">
      <h2>{title}</h2>
      <p>{description}</p>

      <div className="card-content">
        {children}
      </div>
    </div>
  );
}

export default Card;
