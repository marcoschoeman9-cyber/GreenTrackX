document.addEventListener("DOMContentLoaded", () => {
  const reviews = [
    {
      name: "Sipho M.",
      text: "GreenTrack’s dashboard changed how we manage our fleet. Real-time alerts saved us thousands in downtime.",
    },
    {
      name: "Lerato K.",
      text: "The G2 Pro units are phenomenal. We’ve never had this level of visibility and control before.",
    },
    {
      name: "Thabo N.",
      text: "Support is lightning fast. I messaged at 2AM and got a response within minutes. That’s next-level service.",
    },
  ];

  const container = document.getElementById("live-reviews");
  container.classList.add("testimonial-slider");

  reviews.forEach((review, index) => {
    const div = document.createElement("div");
    div.className = "testimonial";
    if (index === 0) div.classList.add("active");
    div.innerHTML = `<p>"${review.text}"</p><strong>- ${review.name}</strong>`;
    container.appendChild(div);
  });

  let current = 0;
  setInterval(() => {
    const testimonials = document.querySelectorAll(".testimonial");
    testimonials[current].classList.remove("active");
    current = (current + 1) % testimonials.length;
    testimonials[current].classList.add("active");
  }, 15000);
});