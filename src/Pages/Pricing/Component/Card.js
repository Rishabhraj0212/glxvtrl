import React from 'react'
import SingleCard from './SingleCard'

const Card = () => {
  const data = [
    {
      id: 1,
      heading: "Basic",
      price: "5 Lakk/month",
      unlimitedAccess: "No unlimited access",
      food: "No food"
    },
    {
      id: 2,
      heading: "Medium",
      price: "10 Lakh/month",
      unlimitedAccess: "Limited access",
      food: "Food available"
    },
    {
      id: 3,
      heading: "Premium",
      price: "25 Lakh/month",
      unlimitedAccess: "Unlimited access",
      food: "Food available"
    }
  ];

  return (
    <div>
      <h1 className="heading">Pricing Plans</h1>
      <section className="cards">
        {data.map((item) => (
          <SingleCard
            key={item.id}
            heading={item.heading}
            price={item.price}
            unlimitedAccess={item.unlimitedAccess}
            food={item.food}
          />
        ))}
      </section>
    </div>
  );
};

export default Card;
