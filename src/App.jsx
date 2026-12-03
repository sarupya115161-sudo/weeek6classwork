
import { useState, useEffect } from "react";
import Handlebars from "handlebars";
import "./App.css";

// Register custom Handlebars helper
Handlebars.registerHelper("formatCurrency", function (price) {
  return "$" + Number(price).toFixed(2);
});

// Handlebars product template
const templateSource = `
  <div class="card">
    <h2>{{title}}</h2>

    <p class="price">
      {{formatCurrency price}}
    </p>

    <p class="discount">
      {{discountPercentage}}% OFF
    </p>

    <div class="tags">
      {{#each tags}}
        <span class="tag {{#if @first}}first-tag{{/if}}">
          {{this}}
        </span>
      {{/each}}
    </div>
  </div>
`;

// Compile the Handlebars template
const compileTemplate = Handlebars.compile(templateSource);

function App() {
  // Store product data
  const [product, setProduct] = useState(null);

  // Track loading status
  const [loading, setLoading] = useState(true);

  // Fetch product from API
  useEffect(() => {
    fetch("https://dummyjson.com/products/1")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to fetch product");
        }
        return response.json();
      })
      .then((data) => {
        setProduct({
          title: data.title,
          price: data.price,
          discountPercentage: data.discountPercentage,
          tags: data.tags
        });

        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching product:", error);
        setLoading(false);
      });
  }, []);

  // Display loading message
  if (loading) {
    return <p className="status">Loading product...</p>;
  }

  // Display error if product is unavailable
  if (!product) {
    return <p className="status">Unable to load product.</p>;
  }

  // Generate HTML using Handlebars
  const html = compileTemplate(product);

  return (
    <main className="app-container">
      <h1 className="page-title">Product Details</h1>

      <div dangerouslySetInnerHTML={{ __html: html }} />
    </main>
  );
}

export default App;
