import Image from "next/image";

export const lab = {
  university: "University of Texas at Arlington",
  department: "IMSE Department",
  labName: "UTA IMSE Data Science & AI Lab",
  pi: {
    name: "Dr. Shouyi Wang",
    title: "Supervisor",
    photo: "/people/shouyi_wang.png",
    links: {
      scholar:
        "https://scholar.google.com/citations?user=K9TqeAIAAAAJ&hl=en&oi=sra",
      website: "https://www.uta.edu/academics/faculty/profile?user=shouyiw",
      email: "shouyiw@uta.edu",
    },
  },

  keywords: [
    "Data Science",
    "Machine Learning",
    "Computer Vision",
    "Agriculture",
    "Healthcare",
    "Time Series Forecasting",
  ],
  members: [
    {
      name: "Sarathkumar Devaraj",
      role: "PhD Student / Researcher",
      photo: "/people/sarathkumar.png",
      links: { linkedin: "https://www.linkedin.com/in/sarathkd/", github: "" },
    },
    {
      name: "Ankit Ranjan",
      role: "PhD Student / Researcher",
      photo: "/people/ankit_rajan.png",
      links: {
        linkedin: "https://www.linkedin.com/in/ranjan-ankit/",
        github: "",
      },
    },
    {
      name: "Ozay Dervis",
      role: "PhD Student / Researcher",
      photo: "/people/ozay_dervis.png",
      links: {
        linkedin: "https://www.linkedin.com/in/dervisozay/",
        github: "",
      },
    },
  ],

  alumni: [
    {
      name: "Bharani Nammi",
      role: "Previous Research Assistant",
      photo: "/people/bharani_nammi.png",
      links: {
        linkedin: "https://www.linkedin.com/in/bharaninammi/",
        github: "",
      },
    },
  ],

  projects: [
    {
      title: "County-Scale Outage Prediction with Spatio-Temporal Transformers",
      area: "Time Series + Deep Learning",
      description:
        "Forecasting outages using temporal and spatial signals with transformer-based models.",
    },
    {
      title: "Glucose Prediction (Healthcare Time Series) + Mobile App",
      area: "Healthcare AI",
      description:
        "Personalized glucose forecasting with interactive visualization for predictions.",
    },
    {
      title: "Fruit Fly Species & Gender Classification",
      area: "Computer Vision",
      description:
        "Hierarchical classification using vision backbones for species and gender prediction.",
    },
    {
      title: "Canopy Temperature Forecasting",
      area: "Agriculture Analytics",
      description:
        "Window-based forecasting with transformer encoders for next-day prediction.",
    },
    {
      title: "Short Video Popularity Prediction (Multi-Modal ML)",
      area: "Multi-Modal ML",
      description:
        "Predicting engagement metrics using video frames, audio, and metadata features.",
    },
  ],
  achievements: [
    {
      title: "Third Place – INFORMS 2025 Data Challenge - Atlanta",
      issuedBy:
        "INFORMS (Institute for Operations Research and the Management Sciences)",
      date: "Oct 2025",
      associatedWith: "The University of Texas at Arlington",
      paragraph: [
        "Our team secured Third Place in the 2025 INFORMS Data Challenge for our paper titled “Geo-Temporal Deep Learning Framework for Forecasting Weather-Driven Power Outages.”",
        "This project addressed the challenge of predicting power grid disruptions using spatial-temporal modeling and deep learning techniques.",
        "Building on our 2024 second-place finish for video popularity prediction, we expanded our research to infrastructure resilience, leveraging geospatial and temporal data for real-world impact.",
        "Grateful to my teammates Ankit Ranjan and Bharani Nammi, and to Dr. Shouyi Wang and Dr. Hieu T. Pham for their guidance and mentorship.",
      ],
      images: [
        "/achievements/informs_2025_group.png",
        "/achievements/informs_2025_certificate.png",
      ],
    },
    {
      title: "Second Place – 2024 INFORMS Data Challenge - Seattle",
      issuedBy: "INFORMS",
      date: "Oct 2024",
      associatedWith: "The University of Texas at Arlington",
      paragraph: [
        "Awarded for the paper “An Integrated Multi-Modal Feature Extraction and Deep Learning Framework for Short Video Popularity Prediction.”",
        "Developed a deep learning framework for predicting TikTok video popularity using multi-modal feature extraction.",
        "Recognized for innovative research and model implementation in AI-driven content analysis.",
        "Supervised by Dr. Shouyi Wang and organized by Dr. Hieu T. Pham.",
      ],
      images: [
        "/achievements/informs_2024_certificate.png",
        "/achievements/informs_2024_group.png",
      ],
    },
  ],
};
