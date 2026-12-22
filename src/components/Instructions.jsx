
function Instructions() {
  const steps = [
    {
      number: "01",
      title: "Create an Account",
      description:
        "Register on our Household Job Portal to get started.",
      icon: "👤"
    },
    {
      number: "02",
      title: "Choose a Service",
      description:
        "Select the household service you need from our six categories.",
      icon: "📋"
    },
    {
      number: "03",
      title: "Explore Workers",
      description:
        "Browse different worker profiles and available options.",
      icon: "🔍"
    },
    {
      number: "04",
      title: "Check Worker Details",
      description:
        "Review experience, location, expected salary and contact information.",
      icon: "📄"
    },
    {
      number: "05",
      title: "Contact Your Worker",
      description:
        "Choose a suitable worker and contact them directly.",
      icon: "🤝"
    }
  ];

  return (
    <section className="instructions-page">
      <div className="instructions-heading">
        <h1>How It Works</h1>
        <p>
          Find the right household worker in just five simple steps.
        </p>
      </div>

      <div className="timeline">
        {steps.map((step) => (
          <div className="timeline-item" key={step.number}>
            <div className="timeline-number">
              {step.number}
            </div>

            <div className="timeline-content">
              <div className="timeline-icon">{step.icon}</div>
              <div>
                <h2>{step.title}</h2>
                <p>{step.description}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Instructions;
