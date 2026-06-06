import './Categories.css';

const Categories = () => {

  const categoryData = [

    {
      title: "Custom T-Shirts",
      image:
        "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=1200&auto=format&fit=crop"
    },

    {
      title: "Gift Printing",
      image:
        "https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?q=80&w=1200&auto=format&fit=crop"
    },

    {
      title: "Photography",
      image:
        "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?q=80&w=1200&auto=format&fit=crop"
    },

    {
      title: "Videography",
      image:
        "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?q=80&w=1200&auto=format&fit=crop"
    },

    {
      title: "Custom Arts",
      image:
        "https://images.unsplash.com/photo-1513364776144-60967b0f800f?q=80&w=1200&auto=format&fit=crop"
    },

    {
      title: "DTF Printing",
      image:
        "https://images.unsplash.com/photo-1504274066651-8d31a536b11a?q=80&w=1200&auto=format&fit=crop"
    }

  ];

  return (

    <section className="categories-section">

      <h2 className="category-title">
        Our Services
      </h2>

      <div className="categories-container">

        {
          categoryData.map((item, index) => (

            <div className="category-card" key={index}>

              <img
                src={item.image}
                alt={item.title}
              />

              <div className="category-overlay">

                <h3>{item.title}</h3>

              </div>

            </div>

          ))
        }

      </div>

    </section>

  );
};

export default Categories;